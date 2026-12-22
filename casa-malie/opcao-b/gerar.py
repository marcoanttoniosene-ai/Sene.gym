# Versão B (para aprovação): aplica texto e estilo por cima da prévia atual, sem alterá-la.
# Uso: python3 gerar.py previa-atual.html previa-b.html
import pathlib, re, sys
aqui = pathlib.Path(__file__).parent
h = pathlib.Path(sys.argv[1]).read_text()

textos = [
 ('<p>Dias lentos.<br>Noites acesas.</p><small>A casa inteira para quem você ama.</small>',
  '<p>A casa fica em Trancoso, com piscina e jardim.</p><small>Alugamos a casa inteira, por temporada.</small>'),
 ('<h2>Feita para estar junto.<br>Pensada nos detalhes.</h2>', '<h2>Como é a casa</h2>'),
 ('Grandes troncos de madeira, telhado alto e panos de vidro que abrem a sala para o verde. A palha filtra o sol e a casa muda de luz ao longo do dia.',
  'A sala tem o telhado alto, de madeira, e portas de vidro que dão para o jardim. A cobertura de palha deixa passar um pouco de sol, e por isso a sala é clara o dia todo.'),
 ('<h2>Tudo para não precisar sair.</h2>', '<h2>O que a casa tem</h2>'),
 ('<h2>Cantos que contam<br>as suas férias.</h2>', '<h2>Jardim, mesa, varanda e quartos</h2>'),
 ('<h2>A piscina acende.<br>A conversa continua.</h2>', '<h2>De noite</h2>'),
 ('Luz na água, a casa toda aberta para o deck e a noite de Trancoso em volta.',
  'A piscina tem iluminação própria, e a sala e a cozinha abrem direto para o deck.'),
 ('<h2>Simples e direto.</h2>', '<h2>Para reservar</h2>'),
 ('<h2>Conheça cada canto.</h2>', '<h2>Todas as fotos</h2>'),
 ('<h2>Vamos criar a sua<br>temporada em Trancoso.</h2>', '<h2>Fale com a gente</h2>'),
 ('<p>Envie as datas e o número de hóspedes.</p>', '<p>Conte quando você quer vir e quantas pessoas são. A conversa continua pelo WhatsApp.</p>'),
 ('<strong>Trancoso</strong>Pé na terra,<br>cabeça leve.', 'Sala aberta para o jardim'),
 ('Ambientes integrados.', 'Sala grande, sem divisórias.'),
 ('<strong>Dentro e fora</strong>', '<strong>Área externa</strong>'),
 ('<strong>Encontros</strong>Cozinhar, sentar, ficar.', '<strong>Refeições</strong>Cozinha junto da mesa.'),
 ('Madeira maciça para juntar todo mundo.', 'Uma mesa comprida, de madeira maciça.'),
 ('<strong>Converse no WhatsApp</strong>', '<strong>Fale no WhatsApp</strong>'),
 ('Datas acertadas, é só fazer as malas.', 'Com tudo combinado, a reserva é confirmada.'),
 ('Deck, prainha e espreguiçadeiras para o dia inteiro.', 'Deck, prainha e espreguiçadeiras.'),
 ('Areia, gol e rede para o jogo da tarde.', 'Campo de areia com gol e rede.'),
 ('<strong>Espaço de sobra</strong>', '<strong>Sala</strong>'),
]
for antes, depois in textos:
    assert antes in h, antes
    h = h.replace(antes, depois)
# rótulos pequenos e espaçados acima de cada título
h, n = re.subn(r'\s*<p class="olho">[^<]*</p>', '', h)
assert n
# setas dentro dos botões e dos cartões
h = h.replace('<i>→</i>', '').replace('<b>→</b>', '')
css = (aqui / 'estilo-b.css').read_text()
fonte = '<link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Karla:wght@300;400;600&display=swap" rel="stylesheet">'
h = h.replace('</head>', fonte + '<style>' + css + '</style></head>')
pathlib.Path(sys.argv[2]).write_text(h)
