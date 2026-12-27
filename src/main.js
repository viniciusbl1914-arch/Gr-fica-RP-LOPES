
import './style.css'


const produtos = [
  {
    nome: 'Lacre fecha sacola',
    categoria: 'Adesivos e etiquetas',
    descricao: 'Lacres personalizados para fechar embalagens.'
  },
  {
    nome: 'Adesivo redondo personalizado',
    categoria: 'Adesivos e etiquetas',
    descricao: 'Adesivos redondos personalizados para sua marca.'
  },
  {
    nome: 'Adesivos com corte personalizado',
    categoria: 'Adesivos e etiquetas',
    descricao: 'Adesivos produzidos em formatos personalizados.'
  },
  {
    nome: 'Adesivo para troca de óleo',
    categoria: 'Adesivos e etiquetas',
    descricao: 'Adesivos para identificação de serviços automotivos.'
  },
  {
    nome: 'Tags personalizadas',
    categoria: 'Tags e bijuterias',
    descricao: 'Tags para embalagens, presentes e produtos.'
  },
  {
    nome: 'Tag para bijuterias',
    categoria: 'Tags e bijuterias',
    descricao: 'Tags personalizadas para bijuterias.'
  },
  {
    nome: 'Cartela para bijuterias',
    categoria: 'Tags e bijuterias',
    descricao: 'Cartelas personalizadas para exposição de bijuterias.'
  },
  {
    nome: 'Cartão de visita com verniz localizado',
    categoria: 'Materiais comerciais',
    descricao: 'Cartões profissionais com acabamento especial.'
  },
  {
    nome: 'Envelope personalizado',
    categoria: 'Materiais comerciais',
    descricao: 'Envelopes personalizados para sua empresa.'
  },
  {
    nome: 'Quadro fiscal',
    categoria: 'Materiais comerciais',
    descricao: 'Quadros fiscais para estabelecimentos comerciais.'
  },
  {
    nome: 'Cardápio',
    categoria: 'Materiais comerciais',
    descricao: 'Cardápios personalizados para restaurantes.'
  },
  {
    nome: 'Folhetos',
    categoria: 'Impressos',
    descricao: 'Folhetos para divulgação de produtos e serviços.'
  },
  {
    nome: 'Talões',
    categoria: 'Impressos',
    descricao: 'Talões personalizados para seu negócio.'
  },
  {
    nome: 'Blocos',
    categoria: 'Impressos',
    descricao: 'Blocos personalizados para anotações.'
  },
  {
    nome: 'Fichas',
    categoria: 'Impressos',
    descricao: 'Fichas impressas para controle e organização.'
  },
  {
    nome: 'Receituários',
    categoria: 'Impressos',
    descricao: 'Receituários personalizados.'
  },
  {
    nome: 'Agenda de papel',
    categoria: 'Impressos',
    descricao: 'Agendas impressas personalizadas.'
  },
  {
    nome: 'Wind banner',
    categoria: 'Comunicação visual',
    descricao: 'Banners verticais para divulgação.'
  },
  {
    nome: 'Backdrop personalizado',
    categoria: 'Comunicação visual',
    descricao: 'Painéis personalizados para eventos e divulgação.'
  },
  {
    nome: 'Banner ou faixa',
    categoria: 'Comunicação visual',
    descricao: 'Materiais de comunicação visual personalizados.'
  },
  {
    nome: 'Chaveiro abridor de garrafa',
    categoria: 'Brindes',
    descricao: 'Brindes personalizados para seus clientes.'
  },
  {
    nome: 'Caneta personalizada',
    categoria: 'Brindes',
    descricao: 'Canetas personalizadas para divulgação da sua marca.'
  },
  {
    nome: 'Chaveiro personalizado',
    categoria: 'Brindes',
    descricao: 'Chaveiros personalizados para seus clientes.'
  },
  {
    nome: 'Squeeze',
    categoria: 'Brindes',
    descricao: 'Squeezes personalizados.'
  },
  {
    nome: 'Manual de padrinhos',
    categoria: 'Eventos',
    descricao: 'Manuais personalizados para padrinhos.'
  },
  {
    nome: 'Calendário de mesa',
    categoria: 'Calendários',
    descricao: 'Calendários personalizados para mesas e escritórios.'
  }
]

document.querySelector('#app').innerHTML = `
  <header>
    <img src="/logo gráfica RP Lopes.png" alt="Gráfica RP Lopes" class="logo">

    <nav>
      <a href="#inicio">Início</a>
      <a href="#produtos">Produtos</a>
      <a href="#contato">Contato</a>
    </nav>
  </header>

  <main>
    <section id="inicio">
      <h2>Sua ideia merece uma boa impressão.</h2>
      <p>Impressos e personalizados para sua empresa ou projeto.</p>
      <a href="#produtos">Conheça nossos produtos</a>
    </section>

    <section id="produtos">
      <h2>Nossos produtos</h2>
      <p>Conheça alguns dos produtos da Gráfica RP LOPES.</p>

      <div id="filtros-categorias" class="filtros-categorias"></div>

<div class="produtos-container">
        ${produtos.map(produto => `
          <article class="produto-card">
            <span>${produto.categoria}</span>
            <h3>${produto.nome}</h3>
            <p>${produto.descricao}</p>
            <a href="#contato">Solicitar orçamento</a>
          </article>
        `).join('')}
      </div>
    </section>
    <section id="contato">
    <h2>Entre em contato</h2>
    <p>Estamos prontos para atender você.</p>
  
    <a href="https://wa.me/5511960709302" target="_blank" rel="noopener noreferrer">
      Fale conosco pelo WhatsApp
    </a>
  
    <a href="mailto:grafica-cartuchos@hotmail.com">
      Envie um e-mail
    </a>
  </section>
  <div id="modal-produto" class="modal-produto">
  <div class="modal-conteudo">
  <button class="fechar-modal">X</button>
  <h2></h2>
  <p></p>

<label for="quantidade-produto">Quantidade desejada:</label>
<input
  type="number"
  id="quantidade-produto"
  min="1"
  placeholder="Ex.: 100"
>

<label for="observacoes-produto">Observações:</label>
<textarea
  id="observacoes-produto"
  placeholder="Descreva tamanho, cores, personalização..."
></textarea>

<a id="modal-whatsapp" href="#" target="_blank" rel="noopener noreferrer">
    Solicitar orçamento pelo WhatsApp
  </a>
</div>
</div>
  </main>
`
const filtros = document.querySelector('#filtros-categorias')

const categorias = [
  'Todos',
  ...new Set(produtos.map(produto => produto.categoria))
]

filtros.innerHTML = categorias.map(categoria => `
  <button class="filtro-btn" data-categoria="${categoria}">
    ${categoria}
  </button>
`).join('')
function mostrarProdutos(categoriaSelecionada = 'Todos') {
  const produtosFiltrados = categoriaSelecionada === 'Todos'
    ? produtos
    : produtos.filter(produto => produto.categoria === categoriaSelecionada)

  document.querySelector('.produtos-container').innerHTML =
    produtosFiltrados.map(produto => `
      <article class="produto-card">
        <span>${produto.categoria}</span>
        <h3>${produto.nome}</h3>
        <p>${produto.descricao}</p>
        <button class="ver-detalhes" data-produto="${produto.nome}">
  Ver detalhes
</button>

<a href="#contato">Solicitar orçamento</a>
      </article>
    `).join('')
}
filtros.addEventListener('click', evento => {
  if (evento.target.classList.contains('filtro-btn')) {

    document.querySelectorAll('.filtro-btn').forEach(botao => {
      botao.classList.remove('ativo')
    })

    evento.target.classList.add('ativo')

    mostrarProdutos(evento.target.dataset.categoria)
  }
})

document.querySelector('.filtro-btn').classList.add('ativo')
mostrarProdutos()
document.addEventListener('click', evento => {
  if (evento.target.classList.contains('ver-detalhes')) {
    const nomeProduto = evento.target.dataset.produto

    const produtoSelecionado = produtos.find(
      produto => produto.nome === nomeProduto
    )

    const modal = document.querySelector('#modal-produto')

modal.querySelector('h2').textContent = produtoSelecionado.nome

modal.querySelector('p').textContent = produtoSelecionado.descricao


modal.style.display = 'flex'
const botaoWhatsApp = document.querySelector('#modal-whatsapp')

botaoWhatsApp.onclick = () => {
  const quantidade = document.querySelector('#quantidade-produto').value
  const observacoes = document.querySelector('#observacoes-produto').value

  const mensagem = `Vim pelo site e gostaria de solicitar um orçamento.
  
Produto: ${produtoSelecionado.nome}
Quantidade: ${quantidade || 'Não informada'}
Observações: ${observacoes || 'Nenhuma'}`

  botaoWhatsApp.href = `https://wa.me/5511960709302?text=${encodeURIComponent(mensagem)}`
}
  }
})
document.querySelector('.fechar-modal').addEventListener('click', () => {
  document.querySelector('#modal-produto').style.display = 'none'
})
document.querySelector('#modal-produto').addEventListener('click', evento => {
  if (evento.target.id === 'modal-produto') {
    evento.target.style.display = 'none'
  }
})
