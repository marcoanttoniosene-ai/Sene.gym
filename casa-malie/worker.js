// Serve a página em /casa-malie/. Os arquivos vão dentro do próprio Worker.
// A lista abaixo segue public/casa-malie: atualize ao incluir ou tirar um arquivo.
import f0 from './public/casa-malie/estilo.css';
import f1 from './public/casa-malie/fotos/campo-p.webp';
import f2 from './public/casa-malie/fotos/campo.webp';
import f3 from './public/casa-malie/fotos/cozinha-p.webp';
import f4 from './public/casa-malie/fotos/cozinha.webp';
import f5 from './public/casa-malie/fotos/fachada-p.webp';
import f6 from './public/casa-malie/fotos/fachada.webp';
import f7 from './public/casa-malie/fotos/jantar-gourmet-p.webp';
import f8 from './public/casa-malie/fotos/jantar-gourmet.webp';
import f9 from './public/casa-malie/fotos/jardim-lateral-p.webp';
import f10 from './public/casa-malie/fotos/jardim-lateral.webp';
import f11 from './public/casa-malie/fotos/living-p.webp';
import f12 from './public/casa-malie/fotos/living.webp';
import f13 from './public/casa-malie/fotos/mapa.webp';
import f14 from './public/casa-malie/fotos/mesa-piscina-p.webp';
import f15 from './public/casa-malie/fotos/mesa-piscina.webp';
import f16 from './public/casa-malie/fotos/mesa-posta-p.webp';
import f17 from './public/casa-malie/fotos/mesa-posta.webp';
import f18 from './public/casa-malie/fotos/piscina-dia-p.webp';
import f19 from './public/casa-malie/fotos/piscina-dia.webp';
import f20 from './public/casa-malie/fotos/piscina-noite-p.webp';
import f21 from './public/casa-malie/fotos/piscina-noite.webp';
import f22 from './public/casa-malie/fotos/sala-noite-p.webp';
import f23 from './public/casa-malie/fotos/sala-noite.webp';
import f24 from './public/casa-malie/fotos/sala-teto-p.webp';
import f25 from './public/casa-malie/fotos/sala-teto.webp';
import f26 from './public/casa-malie/fotos/suite-casal-p.webp';
import f27 from './public/casa-malie/fotos/suite-casal.webp';
import f28 from './public/casa-malie/fotos/suite-solteiro-p.webp';
import f29 from './public/casa-malie/fotos/suite-solteiro.webp';
import f30 from './public/casa-malie/fotos/varanda-noite-p.webp';
import f31 from './public/casa-malie/fotos/varanda-noite.webp';
import f32 from './public/casa-malie/index.html';
import f33 from './public/casa-malie/site.js';

const ARQUIVOS = {
  'estilo.css': [f0, 'text/css; charset=utf-8'],
  'fotos/campo-p.webp': [f1, 'image/webp'],
  'fotos/campo.webp': [f2, 'image/webp'],
  'fotos/cozinha-p.webp': [f3, 'image/webp'],
  'fotos/cozinha.webp': [f4, 'image/webp'],
  'fotos/fachada-p.webp': [f5, 'image/webp'],
  'fotos/fachada.webp': [f6, 'image/webp'],
  'fotos/jantar-gourmet-p.webp': [f7, 'image/webp'],
  'fotos/jantar-gourmet.webp': [f8, 'image/webp'],
  'fotos/jardim-lateral-p.webp': [f9, 'image/webp'],
  'fotos/jardim-lateral.webp': [f10, 'image/webp'],
  'fotos/living-p.webp': [f11, 'image/webp'],
  'fotos/living.webp': [f12, 'image/webp'],
  'fotos/mapa.webp': [f13, 'image/webp'],
  'fotos/mesa-piscina-p.webp': [f14, 'image/webp'],
  'fotos/mesa-piscina.webp': [f15, 'image/webp'],
  'fotos/mesa-posta-p.webp': [f16, 'image/webp'],
  'fotos/mesa-posta.webp': [f17, 'image/webp'],
  'fotos/piscina-dia-p.webp': [f18, 'image/webp'],
  'fotos/piscina-dia.webp': [f19, 'image/webp'],
  'fotos/piscina-noite-p.webp': [f20, 'image/webp'],
  'fotos/piscina-noite.webp': [f21, 'image/webp'],
  'fotos/sala-noite-p.webp': [f22, 'image/webp'],
  'fotos/sala-noite.webp': [f23, 'image/webp'],
  'fotos/sala-teto-p.webp': [f24, 'image/webp'],
  'fotos/sala-teto.webp': [f25, 'image/webp'],
  'fotos/suite-casal-p.webp': [f26, 'image/webp'],
  'fotos/suite-casal.webp': [f27, 'image/webp'],
  'fotos/suite-solteiro-p.webp': [f28, 'image/webp'],
  'fotos/suite-solteiro.webp': [f29, 'image/webp'],
  'fotos/varanda-noite-p.webp': [f30, 'image/webp'],
  'fotos/varanda-noite.webp': [f31, 'image/webp'],
  'index.html': [f32, 'text/html; charset=utf-8'],
  'site.js': [f33, 'text/javascript; charset=utf-8'],
};

export default {
  fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/casa-malie') return Response.redirect(`${url.origin}/casa-malie/${url.search}`, 301);
    const nome = url.pathname.replace(/^\/casa-malie\//, '') || 'index.html';
    const arquivo = Object.hasOwn(ARQUIVOS, nome) && ARQUIVOS[nome];
    if (!arquivo) return new Response('Página não encontrada', { status: 404 });
    const [corpo, tipo] = arquivo;
    const cache = nome.endsWith('.webp') ? 'public, max-age=86400' : 'no-cache';
    return new Response(corpo, { headers: { 'content-type': tipo, 'cache-control': cache } });
  },
};
