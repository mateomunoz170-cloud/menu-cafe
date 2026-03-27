// PRODUCTOS
const products = [
  {name:"Espresso", price:1200, cat:"cafe"},
  {name:"Cappuccino", price:1500, cat:"cafe"},
  {name:"Latte", price:1600, cat:"cafe"},
  {name:"Croissant", price:1800, cat:"desayuno"},
  {name:"Desayuno París", price:3500, cat:"desayuno"},
  {name:"Cheesecake", price:2800, cat:"postre"}
];

// CARGAR CARRITO DESDE MEMORIA
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// RENDER MENÚ
function render(filter="all"){
  const menu = document.getElementById("menu");
  menu.innerHTML = "";

  products
    .filter(p => filter==="all" || p.cat===filter)
    .forEach(p=>{
      menu.innerHTML += `
      <div class="card">
        <h3>${p.name}</h3>
        <p>${p.cat}</p>
        <div class="price">$${p.price}</div>
        <button onclick="addToCart(this,'${p.name}',${p.price})">Agregar</button>
      </div>`;
    });
}

// FILTRO
function filterCategory(event, category){
  document.querySelectorAll(".categories button")
    .forEach(b => b.classList.remove("active"));

  event.target.classList.add("active");
  render(category);
}

// AGREGAR AL CARRITO
function addToCart(btn, name, price){

  // animación
  const card = btn.parentElement;
  card.classList.add("clicked");
  setTimeout(()=>card.classList.remove("clicked"),200);

  cart.push({name, price});

  saveCart();
  updateCart();
}

// GUARDAR
function saveCart(){
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ACTUALIZAR
function updateCart(){
  const container = document.getElementById("cartItems");
  const totalEl = document.getElementById("total");
  const count = document.getElementById("count");

  container.innerHTML = "";
  let total = 0;

  cart.forEach(item=>{
    total += item.price;

    container.innerHTML += `
    <div class="cart-item">
      <span>${item.name}</span>
      <span>$${item.price}</span>
    </div>`;
  });

  totalEl.innerText = "$" + total;
  count.innerText = cart.length;
}

// ABRIR
function openCart(){
  document.getElementById("cartPanel").classList.add("open");
  document.getElementById("overlay").classList.add("active");
}

// CERRAR
function closeCart(){
  document.getElementById("cartPanel").classList.remove("open");
  document.getElementById("overlay").classList.remove("active");
}

// ESC PARA CERRAR
document.addEventListener("keydown", (e)=>{
  if(e.key === "Escape"){
    closeCart();
  }
});

// WHATSAPP
function sendWhatsApp(){
  if(cart.length === 0){
    alert("Carrito vacío");
    return;
  }

  let message = "Pedido:%0A%0A";
  let total = 0;

  cart.forEach(item=>{
    message += `- ${item.name} ($${item.price})%0A`;
    total += item.price;
  });

  message += `%0ATotal: $${total}`;

  const phone = "5492984190274";

  window.open(`https://wa.me/${phone}?text=${message}`);
}

// INICIO
render();
updateCart();