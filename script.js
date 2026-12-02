
const produtos = [
  {
    nome: "SHOW COMPLETO",
    preco: 6500,
    duracao: "1h30",
    descricao: "Uma experiência completa com performances, coreografias e balé.",
    imagem: "imagens/snv-5.jpg",
    categoria: "Experiência completa",
    destaque: true,
    classe: "show-completo",
    botao: "Ver detalhes"
  },
  {
    nome: "POCKET SHOW",
    preco: 3000,
    duracao: "30 minutos",
    descricao: "Uma apresentação dinâmica para eventos corporativos e intervalos.",
    imagem: "imagens/snv-pkts.JPG",
    categoria: "Show compacto",
    destaque: false,
    classe: "pocket-show",
    botao: "Ver detalhes"
  },
  {
    nome: "PARTICIPAÇÃO ESPECIAL",
    preco: 599.99,
    duracao: "15 minutos",
    descricao: "Participação especial para colegas artistas em shows e projetos audiovisuais.",
    imagem: "imagens/snv-pe.JPG",
    categoria: "Participação em shows",
    destaque: false,
    classe: "participacao",
    botao: "Ver detalhes"
  }
];


// FORMATAÇÃO DE PREÇO

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}


// CRIAÇÃO DOS CARDS

function criarCard(produto) {
  const card = document.createElement("article");

  card.className = `card ${produto.classe}`;

  // Destaque opcional
  if (produto.destaque) {
    card.classList.add("destaque");
  }

  // Imagem
  const imagem = document.createElement("img");
  imagem.src = produto.imagem;
  imagem.alt = produto.nome;

  // Nome
  const nome = document.createElement("h3");
  nome.textContent = produto.nome;

  // Preço
  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = formatarPreco(produto.preco);

  // Botão
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = produto.botao || "Ver detalhes";

  botao.addEventListener("click", function() {
    abrirModal(produto);
  });

  // Montagem do card
  card.append(imagem, nome, preco, botao);

  return card;
}


// ABRIR MODAL

function abrirModal(produto) {
  const modal = document.getElementById("modal-servico");

  document.getElementById("modal-imagem").src = produto.imagem;
  document.getElementById("modal-imagem").alt = produto.nome;

  document.getElementById("modal-nome").textContent = produto.nome;

  document.getElementById("modal-categoria").textContent =
    produto.categoria;

  document.getElementById("modal-descricao").textContent =
    produto.descricao;

  document.getElementById("modal-duracao").textContent =
    "Duração: " + produto.duracao;

  document.getElementById("modal-preco").textContent =
    formatarPreco(produto.preco);

  // Link personalizado para orçamento
  const botaoOrcamento = document.getElementById("modal-botao");

  const telefone = "5579999999999"; // Substitua pelo WhatsApp real

  const mensagem = `Olá! Tenho interesse no serviço ${produto.nome} da Supernova. Gostaria de solicitar um orçamento.`;

  botaoOrcamento.href =
    `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

  modal.showModal();
}


// FECHAR MODAL PELO BOTÃO X

const modal = document.getElementById("modal-servico");

document.getElementById("fechar-modal").addEventListener("click", function() {
  modal.close();
});


// FECHAR CLICANDO FORA DO MODAL

modal.addEventListener("click", function(event) {
  if (event.target === modal) {
    modal.close();
  }
});


// EXIBIR PRODUTOS

function mostrarProdutos() {
  const lista = document.getElementById("lista-produtos");

  lista.innerHTML = "";

  produtos.forEach(function(produto) {
    const card = criarCard(produto);
    lista.appendChild(card);
  });
}


// INICIAR CATÁLOGO

mostrarProdutos();
