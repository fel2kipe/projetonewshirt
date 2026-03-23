const produtos = [
    { id: 1, cat: 'nacionais', nome: 'Flamengo Home', preco: 89.90, img: 'img/flamengo.png', desc: 'A clássica Manto Sagrado. Listras em vermelho e preto com tecido premium.' },
    { id: 2, cat: 'nacionais', nome: 'Palmeiras Oficial', preco: 89.90, img: 'img/palmeiras.png', desc: 'O verde imponente da Academia com detalhes em dourado.' },
    { id: 3, cat: 'nacionais', nome: 'Grêmio Tricolor', preco: 89.90, img: 'img/gremio.png', desc: 'As tradicionais listras do imortal com acabamento de alta qualidade.' },
    { id: 4, cat: 'nacionais', nome: 'Inter Colorada', preco: 89.90, img: 'img/inter.png', desc: 'O vermelho vibrante do Clube do Povo, foco em tradição e conforto.' },
    { id: 5, cat: 'internacionais', nome: 'Real Madrid', preco: 99.90, img: 'img/real.png', desc: 'A realeza do futebol. O branco clássico dos merengues.' },
    { id: 6, cat: 'internacionais', nome: 'Manchester City', preco: 99.90, img: 'img/city.png', desc: 'O azul celeste moderno que domina a Inglaterra.' },
    { id: 7, cat: 'internacionais', nome: 'Barcelona', preco: 99.90, img: 'img/barca.png', desc: 'O poder das cores da Catalunha em design exclusivo.' },
    { id: 8, cat: 'internacionais', nome: 'Bayern Munique', preco: 99.90, img: 'img/bayern.png', desc: 'A força da Baviera em vermelho e branco imponente.' },
    { id: 9, cat: 'retro', nome: 'Brasil 1970', preco: 119.90, img: 'img/br70.png', desc: 'O futebol arte do Tri. Reviva a era de ouro do Rei Pelé.' },
    { id: 10, cat: 'retro', nome: 'Argentina 1986', preco: 119.90, img: 'img/arg86.png', desc: 'A histórica camisa de Maradona na conquista do bi mundial.' },
    { id: 11, cat: 'retro', nome: 'Milan 1994', preco: 119.90, img: 'img/milan.png', desc: 'O icônico rubro-negro italiano que marcou época na Europa.' },
    { id: 12, cat: 'retro', nome: 'França 1998', preco: 119.90, img: 'img/franca.png', desc: 'O design da primeira estrela francesa em solo próprio.' },
    { id: 13, cat: 'personalizadas', nome: 'Personalizada', preco: 139.90, img: 'img/p1.png', desc: 'Camisa personalizada com design único e qualidade premium.' }
];

let sacola = JSON.parse(localStorage.getItem('newShirt_cart')) || [];

// LÓGICA DA BUSCA (ABRIR/FECHAR)
const searchToggle = document.getElementById('search-toggle');
const searchBar = document.getElementById('search-bar-container');
const searchInput = document.getElementById('search-input');
const searchExec = document.getElementById('search-exec');

searchToggle.onclick = () => {
    searchBar.classList.toggle('search-bar-visible');
    searchBar.classList.toggle('search-bar-hidden');
    if(searchBar.classList.contains('search-bar-visible')) searchInput.focus();
};

function realizarBusca() {
    const termo = searchInput.value.toLowerCase();
    if(termo.trim() === "") return;
    searchBar.classList.replace('search-bar-visible', 'search-bar-hidden');
    const resultados = produtos.filter(p => p.nome.toLowerCase().includes(termo));
    renderizarProdutos(resultados, `Resultados para: "${termo}"`);
}

searchExec.onclick = realizarBusca;
searchInput.onkeypress = (e) => { if(e.key === 'Enter') realizarBusca(); };

// CATEGORIAS E EXIBIÇÃO
function loadCategory(category) {
    const lista = (category === 'todas') ? produtos : produtos.filter(p => p.cat === category);
    renderizarProdutos(lista, category.toUpperCase());
}

function renderizarProdutos(lista, titulo) {
    const main = document.getElementById('content-area');
    let html = `<section class="products"><h2 style="text-align:center; margin:30px 0; color:var(--azul-claro);">${titulo}</h2><div class="product-grid">`;
    
    if(lista.length === 0) html += `<p style="grid-column: 1/-1; text-align:center;">Nada encontrado.</p>`;

    lista.forEach(p => {
        html += `
            <div class="product-item">
                <img src="${p.img}">
                <p><b>${p.nome}</b></p>
                <button class="btn-details" onclick="showDetails(${p.id})">Ver Detalhes</button><br>
                <select id="size-${p.id}" style="margin:5px 0; padding:5px; border-radius:5px; border:1px solid var(--azul-claro);">
                    <option>P</option><option>M</option><option>G</option><option>GG</option>
                </select>
                <p>R$ ${p.preco.toFixed(2).replace('.', ',')}</p>
                <button class="btn-primary" onclick="addCarrinho(${p.id})">ADICIONAR</button>
            </div>`;
    });
    html += `</div><button class="btn-primary" onclick="window.location.reload()" style="margin:40px auto; display:block;">VOLTAR</button></section>`;
    main.innerHTML = html;
    window.scrollTo(0, 0);
}

// DETALHES E CARRINHO
function showDetails(id) {
    const p = produtos.find(item => item.id === id);
    document.getElementById('details-body').innerHTML = `
        <img src="${p.img}" style="width:150px">
        <h3>${p.nome}</h3>
        <p style="margin:10px 0;">${p.desc}</p>
        <p style="font-weight:bold; color:var(--azul-claro);">R$ ${p.preco.toFixed(2).replace('.', ',')}</p>`;
    document.getElementById('details-modal').style.display = 'flex';
}

function closeDetails() { document.getElementById('details-modal').style.display = 'none'; }

function addCarrinho(id) {
    const p = produtos.find(item => item.id === id);
    const tam = document.getElementById(`size-${id}`).value;
    sacola.push({ ...p, tamanho: tam, idUnico: Date.now() + Math.random() });
    localStorage.setItem('newShirt_cart', JSON.stringify(sacola));
    atualizarInterfaceSacola();
    document.getElementById('cart-modal').classList.add('active');
}

function atualizarInterfaceSacola() {
    const container = document.getElementById('cart-items-container');
    container.innerHTML = '';
    let total = 0;
    
    sacola.forEach(item => {
        total += item.preco;
        container.innerHTML += `
            <div class="cart-item" style="display: flex; align-items: center; gap: 10px;">
                <img src="${item.img}" alt="${item.nome}" style="width: 50px; height: 50px; object-fit: contain; border-radius: 5px; background: #f9f9f9;">
                
                <div style="flex: 1;">
                    <p style="font-weight: bold; font-size: 0.9rem; margin: 0;">${item.nome}</p>
                    <span style="font-size: 0.8rem; color: #666;">Tam: ${item.tamanho} - R$ ${item.preco.toFixed(2).replace('.', ',')}</span>
                </div>
                
                <button class="btn-remove" onclick="removerItem(${item.idUnico})">🗑️</button>
            </div>`;
    });
    
    document.getElementById('total').innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

function removerItem(idUnico) {
    sacola = sacola.filter(i => i.idUnico !== idUnico);
    localStorage.setItem('newShirt_cart', JSON.stringify(sacola));
    atualizarInterfaceSacola();
}

document.getElementById('cart-btn').onclick = () => document.getElementById('cart-modal').classList.add('active');
document.getElementById('close-cart').onclick = () => document.getElementById('cart-modal').classList.remove('active');

function irParaPagamento() {
    if(sacola.length === 0) return;
    let msg = "*NOVO PEDIDO NEW SHIRT*%0A%0A";
    sacola.forEach(i => msg += `- ${i.nome} (${i.tamanho})%0A`);
    msg += `%0A*Total: ${document.getElementById('total').innerText}*`;
    window.open(`https://wa.me/5551992716446?text=${msg}`, '_blank');
}

atualizarInterfaceSacola();
function loadSobreNos() {
    const main = document.getElementById('content-area');
    
    // Rola para o topo antes de trocar o conteúdo
    window.scrollTo(0, 0);

    main.innerHTML = `
        <section class="about-container" style="padding: 60px 10%; text-align: center; animation: fadeIn 0.5s ease;">
            <img src="img/logo.png" alt="New Shirt Logo" style="width: 180px; margin-bottom: 40px;">
            
            <div style="max-width: 600px; margin: 0 auto; line-height: 1.8; color: #111; font-weight: 600; font-size: 1.1rem; text-align: justify;">
                <p>A New Shirt é uma loja especializada na venda de camisas de futebol, fundada em 2021 com o objetivo de levar aos apaixonados por futebol produtos de qualidade, estilo e autenticidade.</p>
                <br>
                <p>Desde o início, a marca nasceu com a missão de conectar torcedores aos seus clubes do coração por meio de camisas que representam história, emoção e paixão pelo esporte.</p>
            </div>

            <div class="social-icons-row" style="display: flex; justify-content: center; gap: 30px; margin-top: 60px;">
                

            <button class="btn-primary" onclick="window.location.reload()" style="margin-top: 50px;">VOLTAR À LOJA</button>
            
            
        </section>
    `;
}