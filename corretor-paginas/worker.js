// Uma página por empreendimento em corretor.sene.eco.br/<nome>.
// Fica na frente do site (Cloudflare Pages) sem alterá-lo: tudo que não for
// página de empreendimento passa direto, e a página inicial só ganha um script.

const SITE = 'Marco Anttonio Sene | MyBroker';
// Caminhos que pertencem ao site e nunca viram página de empreendimento.
const RESERVED = new Set(['admin', 'api', 'css', 'js', 'img', 'media', 'uploads', '_paginas', 'casa-recanto-do-bosque']);

export const slug = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// id -> slug, sem repetir e sem colidir com caminhos do site.
export function slugMap(content) {
  const map = {}, used = new Set(RESERVED);
  for (const p of [...(content.properties || []), ...(content.listings || [])]) {
    if (p.visible === false) continue;
    let s = slug(p.name) || slug(p.id);
    if (!s) continue;
    if (used.has(s)) s = `${s}-${slug(p.id)}`;
    used.add(s);
    map[p.id] = s;
  }
  return map;
}

// Roda no navegador, depois do site.js.
function client() {
  const data = JSON.parse(document.getElementById('paginas-data').textContent);
  const urlOf = id => data.slugs[id] && `/${data.slugs[id]}`;
  const newTab = a => { a.target = '_blank'; a.rel = 'noopener'; };

  if (!data.current) {
    // Página inicial: cada empreendimento abre em outra aba.
    const idOf = el => el.classList.contains('card') ? el.id.replace(/^imovel-/, '')
      : (el.dataset.imovel || (el.getAttribute('href') || '').replace(/^#imovel-/, ''));
    const prepare = () => {
      document.querySelectorAll('a.strip-item').forEach(a => {
        const id = idOf(a);
        if (urlOf(id)) { a.dataset.imovel = id; a.href = urlOf(id); newTab(a); }
      });
      document.querySelectorAll('.card .link-more').forEach(el => {
        const url = urlOf(idOf(el.closest('.card')));
        if (!url || el.tagName === 'A') return;
        const a = document.createElement('a');
        a.className = el.className; a.textContent = el.textContent; a.href = url; newTab(a);
        el.replaceWith(a);
      });
    };
    new MutationObserver(prepare).observe(document.querySelector('main'), { childList: true, subtree: true });
    prepare();
    const handle = e => {
      const el = e.target.closest('.card, a.strip-item');
      if (!el || !urlOf(idOf(el))) return;
      if (el.matches('.card')) {
        if (e.target.closest('a')) return; // links do card seguem normalmente
        if (e.type === 'keydown' && ((e.key !== 'Enter' && e.key !== ' ') || e.target !== el)) return;
        e.preventDefault();
        window.open(urlOf(idOf(el)), '_blank', 'noopener');
      } else if (e.type === 'keydown') return;
      e.stopPropagation(); // impede o pop-up antigo
    };
    document.addEventListener('click', handle, true);
    document.addEventListener('keydown', handle, true);
    // Links antigos (/#imovel-x) vão para a página nova.
    const old = urlOf(location.hash.replace(/^#imovel-/, ''));
    if (location.hash.startsWith('#imovel-') && old) location.replace(old);
    return;
  }

  // Página do empreendimento: o detalhe (e as condições) aparecem no corpo da página.
  const main = document.querySelector('main');
  const detail = document.getElementById('detail');
  const cond = document.getElementById('cond');
  main.prepend(detail, cond);
  for (const d of [detail, cond]) {
    d.showModal = () => d.setAttribute('open', '');
    d.close = () => {};
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    const h = a.getAttribute('href');
    if (h.length > 1 && !a.closest('dialog')) a.href = h === '#top' ? '/' : `/${h}`;
  });
  // O site abre o detalhe a partir do #imovel-<id>; depois o endereço volta a ficar limpo.
  history.replaceState(null, '', `${location.pathname}${location.search}#imovel-${data.current}`);
  new MutationObserver((_, obs) => {
    if (!detail.open) return;
    obs.disconnect();
    setTimeout(() => history.replaceState(null, '', location.pathname + location.search), 0);
    // Condições de pagamento sempre visíveis, quando existirem.
    const btn = document.getElementById('dCondBtn');
    setTimeout(() => { if (!btn.hidden && !cond.open) btn.click(); btn.style.display = 'none'; scrollTo(0, 0); setTimeout(() => scrollTo(0, 0), 300); }, 0);
  }).observe(detail, { attributes: true, attributeFilter: ['open'] });
}

const CSS = `
.pagina-imovel main > :not(#detail):not(#cond):not(#contato) { display: none !important; }
.pagina-imovel dialog#detail[open], .pagina-imovel dialog#cond[open] {
  position: static; display: block; width: min(980px, calc(100% - 24px)); max-width: none; max-height: none;
  margin: 24px auto; overflow: visible; animation: none; }
.pagina-imovel #detail .detail-close, .pagina-imovel #cond .detail-close { display: none; }
.pagina-imovel #cond::before { display: none; }
.pagina-imovel #detail .detail-media { border-radius: 18px 18px 0 0; overflow: hidden; }
`;

const esc = o => JSON.stringify(o).replace(/</g, '\\u003c');

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = env.ORIGIN || url.origin; // ORIGIN só é usado em teste local
    const pass = () => env.ORIGIN ? fetch(new Request(origin + url.pathname + url.search, request)) : fetch(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') return pass();

    const isHome = url.pathname === '/' || url.pathname === '/index.html';
    const m = url.pathname.match(/^\/([^/.]+)\/?$/);
    if (!isHome && (!m || RESERVED.has(m[1].toLowerCase()))) return pass();

    try {
      const content = await (await fetch(`${origin}/api/content`)).json();
      const slugs = slugMap(content);
      let property = null;
      if (!isHome) {
        const wanted = slug(decodeURIComponent(m[1]));
        const id = Object.keys(slugs).find(k => slugs[k] === wanted) || (slugs[wanted] ? wanted : null);
        if (!id) return pass();
        if (url.pathname !== `/${slugs[id]}`) return Response.redirect(`${url.origin}/${slugs[id]}${url.search}`, 301);
        property = [...(content.properties || []), ...(content.listings || [])].find(p => p.id === id);
      }

      const page = await fetch(`${origin}/`, { headers: { accept: 'text/html' } });
      if (!page.ok) return pass();
      const data = { slugs, current: property?.id || null };
      let rewriter = new HTMLRewriter().on('body', {
        element(el) {
          el.append(`<script type="application/json" id="paginas-data">${esc(data)}</script><script>(${client})();</script>`, { html: true });
          if (property) el.setAttribute('class', `${el.getAttribute('class') || ''} pagina-imovel`);
        },
      });
      if (property) {
        const title = `${property.name} | ${SITE}`;
        const desc = property.hook || property.description || '';
        const image = property.cover ? new URL(property.cover, url.origin).href : '';
        const attr = v => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
        rewriter = rewriter
          .on('title', { element(el) { el.setInnerContent(title); } })
          .on('meta[name="description"]', { element(el) { el.setAttribute('content', desc); } })
          .on('head', {
            element(el) {
              el.append(`<link rel="canonical" href="${attr(`${url.origin}/${slugs[property.id]}`)}">
<meta property="og:type" content="website"><meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(desc)}"><meta property="og:url" content="${attr(`${url.origin}/${slugs[property.id]}`)}">
${image ? `<meta property="og:image" content="${attr(image)}">` : ''}<style>${CSS}</style>`, { html: true });
            },
          });
      }
      const headers = new Headers(page.headers);
      ['content-length', 'content-encoding', 'etag', 'link'].forEach(h => headers.delete(h));
      headers.set('cache-control', 'no-cache');
      return rewriter.transform(new Response(page.body, { status: 200, headers }));
    } catch (e) {
      console.error(e);
      return pass(); // em caso de falha, o site original continua funcionando
    }
  },
};
