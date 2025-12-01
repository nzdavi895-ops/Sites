// =========================
//  LISTA DE JOGOS DO SITE
// =========================

const jogos = [
  {
    nome: "Subway Surfers",
    descricao: "Corrida infinita nas trilhas!",
    img: "https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=40,height=40,fit=cover,f=auto/9eaad361da7de9a195dad731d0495437/subway-surfers.png",
    link: "https://poki.com/br/g/subway-surfers"
  },
  {
    nome: "Moto X3M",
    descricao: "Corrida radical cheia de obstáculos",
    img: "https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=40,height=40,fit=cover,f=auto/2c6d5a46cdbceada277c870ce1c389ee/moto-x3m.jpg",
    link: "https://poki.com/br/g/moto-x3m"
  },
  {
    nome: "Dino Game",
    descricao: "Pule os obstaculos!",
    img: "https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=40,height=40,fit=cover,f=auto/9afd3b92ab41ffca7f368a8fcbd6d39a75894efe0edbc14cf1f067cf625e6678/dinosaur-game.png",
    link: "https://poki.com/br/g/dinosaur-game"
  },
  {
    nome: "Stickman Hook",
    descricao: "Balance e complete os desafios",
    img: "https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=40,height=40,fit=cover,f=auto/99e090d154caf30f3625df7e456d5984/stickman-hook.png",
    link: "https://poki.com/br/g/stickman-hook"
  },
  {
    nome: "Drive Mad",
    descricao: "Dirija sem capotar!",
    img: "https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=40,height=40,fit=cover,f=auto/83136a4ff341bdde01fb0bdab16a666a/drive-mad.png",
    link: "https://poki.com/br/g/drive-mad"
  },
  {
    nome: "Temple Run 2",
    descricao: "Corra pelas ruínas!",
    img: "https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=40,height=40,fit=cover,f=auto/b5c8b617f65be7cc4d56dd3657590ae7/temple-run-2.png",
    link: "https://poki.com/br/g/temple-run-2"
  }
];


// =========================================
//  GERAR OS CARDS DOS JOGOS AUTOMATICAMENTE
// =========================================

const lista = document.getElementById("listaJogos");

jogos.forEach(jogo => {
  const card = `
    <a href="${jogo.link}" target="_blank"
      class="group bg-white/5 hover:bg-white/10 transition-all duration-300 rounded-3xl p-4 border border-white/10 backdrop-blur-md shadow-lg shadow-purple-500/10 hover:shadow-purple-500/30">
      
      <div class="overflow-hidden rounded-2xl">
        <img src="${jogo.img}" class="rounded-2xl group-hover:scale-110 transition duration-500">
      </div>

      <h2 class="text-xl mt-3 font-semibold tracking-wide">${jogo.nome}</h2>
      <p class="text-sm opacity-60">${jogo.descricao}</p>
    </a>
  `;

  lista.innerHTML += card;
});


// ==========================
//  MENU LATERAL (Abrir/Fechar)
// ==========================

function toggleMenu() {
  document.getElementById("menuLateral").classList.toggle("menu-open");
  document.getElementById("overlay").classList.toggle("overlay-active");
}

function closeMenu() {
  document.getElementById("menuLateral").classList.remove("menu-open");
  document.getElementById("overlay").classList.remove("overlay-active");
}


// ==========================
//  ALTERAR TEMA (Claro/Escuro)
// ==========================

function toggleTheme() {
  document.body.classList.toggle("tema-claro");
}
