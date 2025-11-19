const menuContainer = document.getElementById("menu-container");
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const cartCounter = document.getElementById("cart-count");
const addressInput = document.getElementById("address");
const addressWarn = document.getElementById("address-warn");
const categoryBtns = document.querySelectorAll(".category-btn");
const btnTop = document.getElementById("btn-top");

// MODAL ELEMENTS
const productModal = document.getElementById("product-modal");
const closeProductModalBtn = document.getElementById("close-product-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalPrice = document.getElementById("modal-price");
const modalTotalBtn = document.getElementById("modal-total-btn");
const addModalBtn = document.getElementById("add-to-cart-modal-btn");
const adicionaisOptions = document.getElementById("adicionais-options");
const modalObs = document.getElementById("modal-obs");
const adicionaisArea = document.getElementById("adicionais-area");
const pontoArea = document.getElementById("ponto-area");   
const bebidaArea = document.getElementById("bebida-area"); 

let cart = [];
let currentProduct = {}; 

// CARREGAR CARRINHO SALVO DO LOCALSTORAGE
const savedCart = localStorage.getItem("fornalhaCart");
if(savedCart) {
    cart = JSON.parse(savedCart);
}

// --- LISTAS DE EXTRAS ---
const extrasBurger = [
    { name: "Bacon", price: 4.00 },
    { name: "Cheddar", price: 3.00 },
    { name: "Ovo", price: 2.00 }
];

const extrasAcai = [
    { name: "Leite em pó", price: 2.00 },
    { name: "Banana", price: 2.00 },
    { name: "Granola", price: 2.00 },
    { name: "Morango", price: 3.00 },
    { name: "Leite Condensado", price: 2.00 }
];

const produtos = [
    // --- ARTESANAIS (Fornalha Burger House) ---
    { id: 1, name: "Clássico da Brasa", desc: "Pão artesanal, burger 180g da casa, queijo prato, alface, tomate e maionese.", price: 23.00, category: "artesanais", image: "./img/foto1.png", extras: extrasBurger, needPonto: true },
    { id: 2, name: "Cheddar Raiz", desc: "Burger 150g, cheddar inglês, cebola caramelizada e pão australiano.", price: 22.00, category: "artesanais", image: "./img/foto2.png", extras: extrasBurger, needPonto: true },
    { id: 3, name: "Rustic Bacon", desc: "Burger 180g, bacon defumado, gouda e molho especial.", price: 25.00, category: "artesanais", image: "./img/foto3.png", extras: extrasBurger, needPonto: true },
    { id: 4, name: "Herb Gourmet", desc: "Burger com ervas, suíço, rúcula, tomate confit e maionese de ervas.", price: 18.00, category: "artesanais", image: "./img/foto4.png", extras: extrasBurger, needPonto: true },
    { id: 5, name: "Brie & Mel Artesanal", desc: "Burger 160g, queijo brie, mel e pimenta rosa.", price: 15.00, category: "artesanais", image: "./img/foto5.png", extras: extrasBurger, needPonto: true },
    { id: 6, name: "Pesto Burguer", desc: "Burger 180g, muçarela, pesto e tomates.", price: 19.00, category: "artesanais", image: "./img/foto6.png", extras: extrasBurger, needPonto: true },
    { id: 7, name: "Campestre Veggie", desc: "Burger grão-de-bico, queijo vegano, maionese manjericão.", price: 25.00, category: "artesanais", image: "./img/foto7.png", extras: extrasBurger, needPonto: true },
    { id: 8, name: "Fumaça do Chef", desc: "Burger 200g defumado, provolone e molho smoky.", price: 32.90, category: "artesanais", image: "./img/foto8.png", extras: extrasBurger, needPonto: true },
    
    // --- ESPECIAIS ---
    { id: 9, name: "Vulcano Prime", desc: "Angus 180g, caccio cavalo, peperoni, spicy.", price: 38.90, category: "especiais", image: "./img/foto9.png", extras: extrasBurger, needPonto: true },
    { id: 10, name: "Trufa Suprema", desc: "Burger 200g, gruyère, cogumelos, trufa.", price: 44.90, category: "especiais", image: "./img/foto10.png", extras: extrasBurger, needPonto: true },
    { id: 11, name: "Golden Honey Bacon", desc: "Cheddar envelhecido, bacon, mel apimentado.", price: 36.90, category: "especiais", image: "./img/foto11.png", extras: extrasBurger, needPonto: true },

    // --- CLÁSSICOS ---
    { id: 20, name: "Clássico Tradicional", desc: "Industrial 90g, queijo, salada.", price: 35.50, category: "classicos", image: "./img/foto20.png", extras: extrasBurger, needPonto: false },
    { id: 21, name: "Cheeseburger Simples", desc: "Industrial 100g, cheddar, ketchup.", price: 16.90, category: "classicos", image: "./img/foto21.png", extras: extrasBurger, needPonto: false },
    { id: 22, name: "Bacon Industrial", desc: "Industrial 100g, bacon, queijo.", price: 21.90, category: "classicos", image: "./img/foto22.png", extras: extrasBurger, needPonto: false },
    { id: 23, name: "Duplo Smash", desc: "2 smash 60g, cheddar, picles.", price: 24.90, category: "classicos", image: "./img/foto23.png", extras: extrasBurger, needPonto: false },
    { id: 24, name: "Frango Crispy", desc: "Frango empanado, alface, maionese.", price: 20.90, category: "classicos", image: "./img/foto24.png", extras: extrasBurger, needPonto: false },
    { id: 25, name: "Cheddar & Onion", desc: "Industrial 100g, creme cheddar, cebola crispy.", price: 22.90, category: "classicos", image: "./img/foto25.png", extras: extrasBurger, needPonto: false },
   
   // --- COMBOS ---
    { id: 30, name: "Combo Tradicional", desc: "Clássico + Fritas + Refri.", price: 28.90, category: "combos", image: "./img/foto30.png", extras: extrasBurger, needPonto: false, needBebida: true },
    { id: 31, name: "Combo Cheese", desc: "Cheese + Fritas + Refri.", price: 26.90, category: "combos", image: "./img/foto31.png", extras: extrasBurger, needPonto: false, needBebida: true },
    { id: 32, name: "Combo Bacon", desc: "Bacon + Fritas + Refri.", price: 32.90, category: "combos", image: "./img/foto32.png", extras: extrasBurger, needPonto: false, needBebida: true },
    { id: 33, name: "Combo Duplo", desc: "Duplo Smash + Fritas + Refri.", price: 36.90, category: "combos", image: "./img/foto33.png", extras: extrasBurger, needPonto: false, needBebida: true },
    { id: 34, name: "Combo Crispy", desc: "Frango + Fritas + Refri.", price: 30.90, category: "combos", image: "./img/foto34.png", extras: extrasBurger, needPonto: false, needBebida: true },
    { id: 35, name: "Combo Cheddar", desc: "Cheddar Onion + Fritas + Refri.", price: 34.90, category: "combos", image: "./img/foto35.png", extras: extrasBurger, needPonto: false, needBebida: true },
   
    // --- PORÇÕES ---
    { id: 40, name: "Batata Frita Pequena", desc: "Porção individual (150g).", price: 14.90, category: "porcoes", image: "./img/foto40.png", extras: extrasBurger, needPonto: false },
    { id: 41, name: "Batata Frita Média", desc: "Ideal para dividir (300g).", price: 22.90, category: "porcoes", image: "./img/foto41.png", extras: extrasBurger, needPonto: false },
    { id: 42, name: "Batata Frita Grande", desc: "Porção família (500g).", price: 29.90, category: "porcoes", image: "./img/foto42.png", extras: extrasBurger, needPonto: false },

    // --- AÇAÍ ---
    { id: 60, name: "Açaí Pequeno (300ml)", desc: "Açaí puro e cremoso.", price: 18.00, category: "acai", image: "./img/foto60.png", extras: extrasAcai, needPonto: false },
    { id: 61, name: "Açaí Grande (500ml)", desc: "Copo caprichado de 500ml.", price: 24.00, category: "acai", image: "./img/foto61.png", extras: extrasAcai, needPonto: false },

    // --- BEBIDAS ---
    { id: 50, name: "Coca-Cola Lata", desc: "350ml gelada.", price: 6.00, category: "bebidas", image: "./img/foto50.png", needPonto: false },
    { id: 51, name: "Guaraná Antarctica Lata", desc: "350ml gelada.", price: 6.00, category: "bebidas", image: "./img/foto51.png", needPonto: false },
    { id: 52, name: "Coca-Cola Zero Lata", desc: "350ml gelada.", price: 6.00, category: "bebidas", image: "./img/foto52.png", needPonto: false },
    { id: 53, name: "Fanta Laranja Lata", desc: "350ml gelada.", price: 6.00, category: "bebidas", image: "./img/foto53.png", needPonto: false },
];

const categoryMap = {
    artesanais: "Hambúrgueres Artesanais",
    especiais: "Especiais",
    classicos: "Clássicos",
    combos: "Combos",
    porcoes: "Porções",
    acai: "Açaí",
    bebidas: "Bebidas"
};

// --- RENDER MENU ---
function renderMenu() {
    menuContainer.innerHTML = "";
    Object.keys(categoryMap).forEach(category => {
        const items = produtos.filter(p => p.category === category);
        if (items.length > 0) {
            const sectionTitle = document.createElement("h2");
            sectionTitle.className = "section-title";
            sectionTitle.innerText = categoryMap[category];
            sectionTitle.id = category;
            
            const grid = document.createElement("div");
            grid.className = "menu-grid";
            
            items.forEach(product => {
                const card = document.createElement("div");
                card.className = "product-card";
                card.innerHTML = `
                    <img src="${product.image}" class="product-img" />
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-desc">${product.desc}</p>
                        <div class="product-price-container">
                            <span class="price">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                            <button class="add-to-cart-btn" data-id="${product.id}"><i class="fa fa-cart-plus"></i></button>
                        </div>
                    </div>`;
                grid.appendChild(card);
            });
            menuContainer.appendChild(sectionTitle);
            menuContainer.appendChild(grid);
        }
    });
}
renderMenu();

// --- NAVEGACAO ---
categoryBtns.forEach(btn => {
    btn.addEventListener("click", function() {
        categoryBtns.forEach(b => b.classList.remove("active"));
        this.classList.add("active");
        const section = document.getElementById(this.getAttribute("data-category"));
        if(section) {
            const offset = section.getBoundingClientRect().top + window.pageYOffset - 120;
            window.scrollTo({ top: offset, behavior: "smooth" });
        }
    });
});

// --- BOTÃO TOPO ---
window.addEventListener("scroll", () => {
    if(window.scrollY > 300) {
        btnTop.classList.remove("hidden");
    } else {
        btnTop.classList.add("hidden");
    }
});

if(btnTop){
    btnTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// --- ABRIR MODAL ---
menuContainer.addEventListener("click", (e) => {
    let btn = e.target.closest(".add-to-cart-btn");
    if(btn) openProductModal(parseInt(btn.getAttribute("data-id")));
});

function openProductModal(id) {
    const product = produtos.find(p => p.id === id);
    if(!product) return;
    currentProduct = product;

    modalImg.src = product.image;
    modalTitle.innerText = product.name;
    modalDesc.innerText = product.desc;
    modalPrice.innerText = `Base: R$ ${product.price.toFixed(2).replace('.', ',')}`;
    modalObs.value = "";
    
    // PONTO DA CARNE
    document.getElementsByName("ponto").forEach(r => r.checked = false);
    if(product.needPonto) {
        pontoArea.classList.remove("hidden");
    } else {
        pontoArea.classList.add("hidden");
    }

    // BEBIDA
    document.getElementsByName("bebida").forEach(r => r.checked = false);
    if(product.needBebida) {
        bebidaArea.classList.remove("hidden");
    } else {
        bebidaArea.classList.add("hidden");
    }

    // EXTRAS
    adicionaisOptions.innerHTML = "";
    if (product.extras && product.extras.length > 0) {
        adicionaisArea.classList.remove("hidden");
        product.extras.forEach(extra => {
            const div = document.createElement("div");
            div.className = "adicional-option";
            div.innerHTML = `
                <label><input type="checkbox" class="extra-checkbox" value="${extra.price}" data-name="${extra.name}"> ${extra.name}</label>
                <span>+ R$ ${extra.price.toFixed(2).replace('.',',')}</span>`;
            adicionaisOptions.appendChild(div);
        });
    } else { 
        adicionaisArea.classList.add("hidden");
    }

    updateModalTotal();
    productModal.style.display = "flex";
}

adicionaisOptions.addEventListener("change", updateModalTotal);
function updateModalTotal() {
    let total = currentProduct.price;
    document.querySelectorAll(".extra-checkbox:checked").forEach(b => total += parseFloat(b.value));
    modalTotalBtn.innerText = total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

closeProductModalBtn.addEventListener("click", () => productModal.style.display = "none");
window.addEventListener("click", (e) => { if(e.target === productModal) productModal.style.display = "none" });

// --- FUNÇÃO PARA AVISOS ---
function showToastWarning(msg, color = "#ef4444") {
    if (typeof Toastify === 'function') {
        Toastify({
            text: msg,
            duration: 3000,
            close: true,
            gravity: "top", 
            position: "right", 
            style: { background: color },
        }).showToast();
    } else {
        alert(msg);
    }
}

// --- ADICIONAR AO CARRINHO ---
addModalBtn.addEventListener("click", () => {
    // 1. Verificar Ponto
    let ponto = "";
    if(currentProduct.needPonto) {
        const p = document.querySelector('input[name="ponto"]:checked');
        if(!p) { 
            showToastWarning("Por favor, selecione o ponto da carne!");
            return;
        }
        ponto = p.value;
    }

    // 2. Verificar Bebida
    let bebida = "";
    if(currentProduct.needBebida) {
        const b = document.querySelector('input[name="bebida"]:checked');
        if(!b) { 
            showToastWarning("Por favor, escolha a bebida do combo!");
            return;
        }
        bebida = b.value;
    }

    // 3. Extras
    const extras = [];
    let totalExtras = 0;
    document.querySelectorAll(".extra-checkbox:checked").forEach(box => {
        extras.push(box.getAttribute("data-name"));
        totalExtras += parseFloat(box.value);
    });

    const newItem = {
        cartId: new Date().getTime(),
        productId: currentProduct.id,
        name: currentProduct.name,
        price: currentProduct.price + totalExtras,
        quantity: 1,
        extras: extras,
        ponto: ponto,
        bebida: bebida, 
        obs: modalObs.value
    };

    addToCartDetailed(newItem);
    productModal.style.display = "none";
});

function addToCartDetailed(newItem) {
    const exists = cart.find(item => 
        item.productId === newItem.productId && 
        JSON.stringify(item.extras) === JSON.stringify(newItem.extras) && 
        item.ponto === newItem.ponto && 
        item.bebida === newItem.bebida && 
        item.obs === newItem.obs
    );
    if(exists) { exists.quantity++; } else { cart.push(newItem); }
    
    updateCartModal();
    showToastWarning("Item adicionado ao carrinho!", "#54cc0a");
}

// --- CARRINHO UI ---
cartBtn.addEventListener("click", () => { updateCartModal(); cartModal.style.display = "flex"; });
cartModal.addEventListener("click", (e) => { if(e.target === cartModal) cartModal.style.display = "none"; });
closeModalBtn.addEventListener("click", () => cartModal.style.display = "none");

function updateCartModal() {
    cartItemsContainer.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
        const extrasHtml = item.extras.length ? `<p class="item-extras">+ ${item.extras.join(", ")}</p>` : '';
        const pontoHtml = item.ponto ? `<p class="item-extras" style="color:#54cc0a">Ponto: ${item.ponto}</p>` : '';
        const bebidaHtml = item.bebida ? `<p class="item-extras" style="color:#e65100; font-weight:bold;">Bebida: ${item.bebida}</p>` : '';
        const obsHtml = item.obs ? `<p class="item-obs">Obs: ${item.obs}</p>` : '';
        
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <div style="flex:1">
                <p style="font-weight:bold">${item.name}</p>
                ${pontoHtml} ${bebidaHtml} ${extrasHtml} ${obsHtml}
                <p>Qtd: ${item.quantity}</p>
                <p style="font-weight:bold">R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</p>
            </div>
            <button class="remove-from-cart-btn" data-cart-id="${item.cartId}" style="color:red; background:none; border:none; cursor:pointer;">Remover</button>
        `;
        cartItemsContainer.appendChild(div);
        total += item.price * item.quantity;
    });
    
    cartTotal.textContent = total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    cartCounter.innerHTML = cart.length;

    // SALVAR NO LOCALSTORAGE
    localStorage.setItem("fornalhaCart", JSON.stringify(cart));
}

cartItemsContainer.addEventListener("click", (e) => {
    if(e.target.classList.contains("remove-from-cart-btn")) {
        const id = parseInt(e.target.getAttribute("data-cart-id"));
        const idx = cart.findIndex(i => i.cartId === id);
        if(idx !== -1) {
            if(cart[idx].quantity > 1) cart[idx].quantity--; else cart.splice(idx, 1);
            updateCartModal();
        }
    }
});

addressInput.addEventListener("input", (e) => { if(e.target.value !== "") { addressInput.style.border = "1px solid #ccc"; addressWarn.classList.add("hidden"); }});

// --- FINALIZAR ---
checkoutBtn.addEventListener("click", () => {
    const isOpen = checkRestaurantOpen();
    if(!isOpen) { 
        showToastWarning("Ops! O restaurante está fechado agora.");
        return; 
    }

    if(cart.length === 0) return;
    if(!addressInput.value) { 
        addressWarn.classList.remove("hidden"); 
        addressInput.style.border = "1px solid red"; 
        showToastWarning("Digite seu endereço para entrega!");
        return; 
    }

    const itemsMsg = cart.map(item => {
        let text = `• ${item.name} (Qtd: ${item.quantity})`;
        if(item.ponto) text += `\n   Ponto: ${item.ponto}`;
        if(item.bebida) text += `\n   Bebida: ${item.bebida}`; 
        if(item.extras.length) text += `\n   + ${item.extras.join(", ")}`;
        if(item.obs) text += `\n   Obs: ${item.obs}`;
        return text;
    }).join("\n\n");

    const msg = encodeURIComponent(`Olá, pedido:\n\n${itemsMsg}\n\nTotal: ${cartTotal.textContent}\nEndereço: ${addressInput.value}`);
    window.open(`https://wa.me/5581984218652?text=${msg}`, "_blank");
    
    // LIMPAR APÓS ENVIAR
    cart = []; 
    localStorage.removeItem("fornalhaCart");
    updateCartModal();
});

// VERIFICAR HORÁRIO (18h as 23h)
function checkRestaurantOpen() { 
    const data = new Date();
    const h = data.getHours(); 
    return h >= 18 && h < 23; 
}

const spanItem = document.getElementById("date-span");
const isOpen = checkRestaurantOpen();

// INICIALIZAR O CARRINHO SALVO AO CARREGAR A PÁGINA
if(cart.length > 0){
    updateCartModal();
}

if(isOpen){
    spanItem.classList.remove("bg-red-500");
    spanItem.classList.add("bg-green-600");
    spanItem.innerHTML = '<i class="fa-regular fa-clock"></i> Aberto agora!';
} else {
    spanItem.classList.remove("bg-green-600");
    spanItem.classList.add("bg-red-500");
    spanItem.innerHTML = '<i class="fa-solid fa-ban"></i> Estamos fechados';
}