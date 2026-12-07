/*
  CONTEÚDO DO PORTFÓLIO — edite só este arquivo.

  NUMEROS:   os números grandes do topo. Use só número que você consegue provar.
  CLIENTES:  marcas e projetos que você já atendeu. Aparecem só como nome.
  TRABALHOS: as peças (vídeos). A ordem aqui é a ordem no site; deixe as mais
             fortes primeiro.
     video:      caminho do .mp4 (ex.: "videos/wake-club.mp4")
     capa:       imagem mostrada antes do vídeo tocar
     tipo:       vira um filtro automaticamente (ex.: "Reels", "Evento", "Campanha")
     metrica:    número da peça (ex.: "159K views"). Vazio = não mostra selo.
     destaque:   true deixa o card grande.
     horizontal: true para vídeo deitado (16:9) — ganha um card largo.

  Para converter um vídeo novo para o site (rodar dentro da pasta portfolio-caio):
    ffmpeg -i ENTRADA.mp4 -c:v libx264 -crf 27 -pix_fmt yuv420p -vf scale=720:-2 -c:a aac -b:a 128k -movflags +faststart videos/NOME.mp4
    ffmpeg -ss 1.5 -i videos/NOME.mp4 -frames:v 1 -q:v 4 videos/NOME.jpg
*/

// Showreel do topo: um .mp4 vertical de 15–30s com seus melhores cortes. Vazio = mostra sua foto.
window.SHOWREEL = "";

window.NUMEROS = [
  { v: "3,2M+", l: "visualizações nas peças desta página" },
  { v: "3M", l: "views em um único reels" },
  { v: "auto", l: "marcas e projetos atendidos" } // "auto" = conta a lista CLIENTES
];

window.CLIENTES = [
  "Wake Club",
  "Fast Escova",
  "Gabriel Fonseca Arquitetura",
  "Marcos Alexandre"
];

window.TRABALHOS = [
  {
    titulo: "Antes e depois: cozinha",
    cliente: "Gabriel Fonseca",
    tipo: "Reels",
    formato: "Gabriel Fonseca Arquitetura · Reels",
    metrica: "3M views",
    video: "videos/gabriel-fonseca.mp4",
    capa: "videos/gabriel-fonseca.jpg",
    destaque: true
  },
  {
    titulo: "Aprender wakeboard em Palmas",
    cliente: "Wake Club",
    tipo: "Reels",
    formato: "Wake Club · Reels",
    metrica: "159K views",
    video: "videos/wake-club.mp4",
    capa: "videos/wake-club.jpg"
  },
  {
    titulo: "Tem Luan Santana",
    cliente: "Fast Escova",
    tipo: "Reels",
    formato: "Fast Escova · Reels",
    metrica: "39K views",
    video: "videos/fast-escova.mp4",
    capa: "videos/fast-escova.jpg"
  },
  {
    titulo: "Revolução Empresarial — dias 16 e 17",
    cliente: "Marcos Alexandre",
    tipo: "Evento",
    formato: "Marcos Alexandre · Chamada de evento",
    metrica: "3K views",
    video: "videos/marcos-alexandre.mp4",
    capa: "videos/marcos-alexandre.jpg",
    horizontal: true
  },
  {
    titulo: "Larguei o Delivery — Ep. 01",
    cliente: "Projeto autoral",
    tipo: "IA",
    formato: "Série animada autoral · IA",
    metrica: "",
    video: "videos/ia-larguei-o-delivery.mp4",
    capa: "videos/ia-larguei-o-delivery.jpg"
  },
  {
    titulo: "Natal de confeitaria",
    cliente: "alternative.ia",
    tipo: "IA",
    formato: "alternative.ia · Vídeo com IA (demo)",
    metrica: "",
    video: "videos/ia-confeitaria-natal.mp4",
    capa: "videos/ia-confeitaria-natal.jpg"
  },
  {
    titulo: "Confraternização de fim de ano",
    cliente: "alternative.ia",
    tipo: "IA",
    formato: "alternative.ia · Vídeo com IA (demo)",
    metrica: "",
    video: "videos/ia-bar-fim-de-ano.mp4",
    capa: "videos/ia-bar-fim-de-ano.jpg"
  },
  {
    titulo: "Cabelo pronto pras festas",
    cliente: "alternative.ia",
    tipo: "IA",
    formato: "alternative.ia · Vídeo com IA (demo)",
    metrica: "",
    video: "videos/ia-salao-fim-de-ano.mp4",
    capa: "videos/ia-salao-fim-de-ano.jpg"
  }
];
