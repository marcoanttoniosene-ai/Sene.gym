// Número que recebe as reservas: só dígitos, com 55 + DDD. Ex.: 5573999999999
const WHATSAPP = '5564984797674';

const fotos = [
  ['fachada','Casa, piscina e jardim'],['living','Living com pé-direito duplo'],
  ['mesa-posta','Mesa posta para o grupo'],['jardim-lateral','Jardim lateral'],
  ['varanda-noite','Varanda à noite'],['mesa-piscina','Jantar com vista para a piscina'],
  ['jantar-gourmet','Jantar e área gourmet'],['suite-solteiro','Quarto com camas de solteiro'],
  ['sala-noite','Sala de estar à noite'],['campo','Campo de areia'],
  ['cozinha','Cozinha gourmet'],['suite-casal','Quarto de casal'],
  ['piscina-dia','Piscina e deck'],['piscina-noite','Piscina iluminada'],['sala-teto','Telhado de madeira e palha']
];
const $ = s => document.querySelector(s);
const header = $('header'), menu = $('.menu'), box = $('.lightbox');

const rolar = () => header.classList.toggle('solido', scrollY > 40);
addEventListener('scroll', rolar, {passive:true}); rolar();
const fechaMenu = aberto => { header.classList.toggle('aberto', aberto); menu.setAttribute('aria-expanded', aberto); };
menu.onclick = () => fechaMenu(!header.classList.contains('aberto'));
$('#nav').onclick = () => fechaMenu(false);

let atual = 0;
function mostra(i){
  atual = (i + fotos.length) % fotos.length;
  const [n, t] = fotos[atual], img = box.querySelector('img');
  img.src = `fotos/${n}.webp`; img.alt = t;
  box.querySelector('figcaption').textContent = t;
}
fotos.forEach(([n, t], i) => {
  const b = document.createElement('button');
  b.innerHTML = `<img loading="lazy" src="fotos/${n}-p.webp" alt="${t}">`;
  b.onclick = () => { mostra(i); box.showModal(); };
  $('.grade').append(b);
});
box.onclick = e => {
  const a = e.target.dataset.a;
  if (a === 'x' || e.target === box) box.close(); else if (a) mostra(atual + +a);
};
box.onkeydown = e => { if (e.key === 'ArrowLeft') mostra(atual-1); if (e.key === 'ArrowRight') mostra(atual+1); };

document.querySelectorAll('[data-foto]').forEach(b => b.onclick = () => {
  mostra(fotos.findIndex(f => f[0] === b.dataset.foto)); box.showModal();
});

const form = $('form'), {chegada, saida} = form.elements;
const hoje = new Date(); hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
chegada.min = saida.min = hoje.toISOString().slice(0,10);
chegada.onchange = () => saida.min = chegada.value;
form.onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form)), br = v => v.split('-').reverse().join('/');
  const aviso = $('.aviso');
  if (d.saida <= d.chegada) return aviso.textContent = 'A saída precisa ser depois da chegada.';
  if (!WHATSAPP) return aviso.textContent = 'O WhatsApp de reservas ainda não foi configurado.';
  aviso.textContent = '';
  const texto = `Olá! Sou ${d.nome} e tenho interesse na Casa Altos de Trancoso.\nChegada: ${br(d.chegada)}\nSaída: ${br(d.saida)}\nHóspedes: ${d.hospedes}${d.msg ? '\n' + d.msg : ''}`;
  location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
};
