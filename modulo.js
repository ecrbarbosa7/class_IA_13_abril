import {
  renderProductos,
  filtrarProductos,
  abrirModalProducto,
  cerrarModal,
  agregarAlCarrito,
  eliminarDelCarrito,
  renderCarrito,
  renderGaleria,
  validarLogin,
  validarRegistro,
  validarContacto
} from "./funciones.js";

const productos = [
  {
    id: 1,
    nombre: "Canon EOS R5",
    categoria: "mirrorless",
    precio: 4299,
    descripcionCorta: "Performance profissional para fotografia e vídeo de alto nível.",
    descripcionLarga:
      "A Canon EOS R5 oferece resolução impressionante, autofocus avançado e gravação de vídeo de topo, ideal para criadores profissionais que exigem precisão e prestígio.",
    caracteristicas: [
      "45 MP Full Frame",
      "Vídeo 8K",
      "Autofocus inteligente",
      "Estabilização interna"
    ],
    imagen:
      "https://images.unsplash.com/photo-1516724562728-afc824a36e84?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    nombre: "Canon EOS R6 Mark II",
    categoria: "mirrorless",
    precio: 2899,
    descripcionCorta: "Equilíbrio perfeito entre velocidade, qualidade e versatilidade.",
    descripcionLarga:
      "Pensada para criadores híbridos, a EOS R6 Mark II entrega excelente desempenho em fotografia e vídeo com foco rápido, ergonomia premium e resultados consistentes.",
    caracteristicas: [
      "24.2 MP Full Frame",
      "Vídeo 4K",
      "Disparo rápido",
      "Autofocus de deteção avançada"
    ],
    imagen:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    nombre: "Canon EOS R8",
    categoria: "mirrorless",
    precio: 1799,
    descripcionCorta: "Compacta, elegante e pronta para criadores modernos.",
    descripcionLarga:
      "A EOS R8 combina mobilidade com qualidade full frame, tornando-se uma excelente escolha para vídeo, retrato e conteúdos digitais com toque profissional.",
    caracteristicas: [
      "Full Frame leve",
      "Vídeo 4K oversampled",
      "Autofocus rápido",
      "Excelente desempenho em baixa luz"
    ],
    imagen:
      "https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    nombre: "Canon EOS 90D",
    categoria: "dslr",
    precio: 1399,
    descripcionCorta: "A DSLR ideal para quem valoriza controlo e tradição.",
    descripcionLarga:
      "A Canon EOS 90D mantém o espírito clássico DSLR com desempenho sólido, grande autonomia e excelente nitidez para fotografia desportiva, retrato e natureza.",
    caracteristicas: [
      "32.5 MP APS-C",
      "Disparo contínuo rápido",
      "Visor ótico",
      "Vídeo 4K sem crop"
    ],
    imagen:
      "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    nombre: "Canon EOS 5D Mark IV",
    categoria: "dslr",
    precio: 2499,
    descripcionCorta: "Ícone profissional com presença e fiabilidade de mercado.",
    descripcionLarga:
      "Reconhecida por fotógrafos profissionais, a 5D Mark IV continua a ser uma referência em robustez, detalhe e consistência para trabalhos exigentes.",
    caracteristicas: [
      "30.4 MP Full Frame",
      "Construção robusta",
      "Excelente cor e detalhe",
      "Sistema AF profissional"
    ],
    imagen:
      "https://i.pinimg.com/736x/b0/ae/72/b0ae727be03ee811721f15fbde6da989.jpg"
  },
  {
    id: 6,
    nombre: "Canon PowerShot G7 X Mark III",
    categoria: "compacta",
    precio: 849,
    descripcionCorta: "Compacta premium para criadores, vlogs e uso diário elegante.",
    descripcionLarga:
      "A PowerShot G7 X Mark III é discreta, portátil e extremamente eficiente para vídeo, vlogging e fotografia lifestyle com acabamento premium.",
    caracteristicas: [
      "Compacta premium",
      "Ideal para vlogging",
      "Ecrã articulado",
      "Ótima qualidade para criadores"
    ],
    imagen:
      "https://images.unsplash.com/photo-1520390138845-fd2d229dd553?auto=format&fit=crop&w=900&q=80"
  }
];

const imagenesGaleria = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1516724562728-afc824a36e84?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?auto=format&fit=crop&w=900&q=80"
];

let carrito = [];
let textoBusqueda = "";
let categoriaActual = "todos";

const productosGrid = document.getElementById("productosGrid");
const inputBusqueda = document.getElementById("inputBusqueda");
const filtroCategoria = document.getElementById("filtroCategoria");

const modalProducto = document.getElementById("modalProducto");
const contenidoModalProducto = document.getElementById("contenidoModalProducto");
const cerrarModalProductoBtn = document.getElementById("cerrarModalProducto");

const panelCarrinho = document.getElementById("panelCarrinho");
const overlayCarrinho = document.getElementById("overlayCarrinho");
const btnCarrinho = document.getElementById("btnCarrinho");
const cerrarCarrinho = document.getElementById("cerrarCarrinho");
const listaCarrinho = document.getElementById("listaCarrinho");
const totalCarrinho = document.getElementById("totalCarrinho");
const contadorCarrinho = document.getElementById("contadorCarrinho");
const btnFinalizar = document.getElementById("btnFinalizar");

const btnAbrirAuth = document.getElementById("btnAbrirAuth");
const modalAuth = document.getElementById("modalAuth");
const cerrarModalAuth = document.getElementById("cerrarModalAuth");
const tabLogin = document.getElementById("tabLogin");
const tabRegistro = document.getElementById("tabRegistro");
const panelLogin = document.getElementById("panelLogin");
const panelRegistro = document.getElementById("panelRegistro");

const btnLogin = document.getElementById("btnLogin");
const btnRegistro = document.getElementById("btnRegistro");
const mensajeLogin = document.getElementById("mensajeLogin");
const mensajeRegistro = document.getElementById("mensajeRegistro");

const formContacto = document.getElementById("formContacto");
const mensajeContacto = document.getElementById("mensajeContacto");

const galeriaGrid = document.getElementById("galeriaGrid");
const btnComprarPack = document.getElementById("btnComprarPack");

function actualizarVistaProductos() {
  const filtrados = filtrarProductos(productos, categoriaActual, textoBusqueda);
  renderProductos(filtrados, productosGrid);
}

function abrirCarrinho() {
  panelCarrinho.classList.add("open");
  overlayCarrinho.classList.remove("hidden");
}

function fecharCarrinhoPanel() {
  panelCarrinho.classList.remove("open");
  overlayCarrinho.classList.add("hidden");
}

function actualizarCarrito() {
  renderCarrito(carrito, listaCarrinho, totalCarrinho, contadorCarrinho);
}

function abrirAuth() {
  modalAuth.classList.remove("hidden");
}

function fecharAuth() {
  modalAuth.classList.add("hidden");
}

function mostrarLogin() {
  tabLogin.classList.add("active");
  tabRegistro.classList.remove("active");
  panelLogin.classList.remove("hidden");
  panelRegistro.classList.add("hidden");
}

function mostrarRegistro() {
  tabRegistro.classList.add("active");
  tabLogin.classList.remove("active");
  panelRegistro.classList.remove("hidden");
  panelLogin.classList.add("hidden");
}

inputBusqueda.addEventListener("input", (e) => {
  textoBusqueda = e.target.value.trim();
  actualizarVistaProductos();
});

filtroCategoria.addEventListener("change", (e) => {
  categoriaActual = e.target.value;
  actualizarVistaProductos();
});

productosGrid.addEventListener("click", (e) => {
  const idDetalle = e.target.dataset.detalle;
  const idComprar = e.target.dataset.comprar;

  if (idDetalle) {
    const producto = productos.find((p) => p.id === Number(idDetalle));
    abrirModalProducto(producto, contenidoModalProducto, modalProducto);
  }

  if (idComprar) {
    const producto = productos.find((p) => p.id === Number(idComprar));
    carrito = agregarAlCarrito(carrito, producto);
    actualizarCarrito();
    abrirCarrinho();
  }
});

contenidoModalProducto.addEventListener("click", (e) => {
  const idComprar = e.target.dataset.modalComprar;

  if (idComprar) {
    const producto = productos.find((p) => p.id === Number(idComprar));
    carrito = agregarAlCarrito(carrito, producto);
    actualizarCarrito();
    cerrarModal(modalProducto);
    abrirCarrinho();
  }
});

cerrarModalProductoBtn.addEventListener("click", () => cerrarModal(modalProducto));
modalProducto.addEventListener("click", (e) => {
  if (e.target === modalProducto) cerrarModal(modalProducto);
});

btnCarrinho.addEventListener("click", abrirCarrinho);
cerrarCarrinho.addEventListener("click", fecharCarrinhoPanel);
overlayCarrinho.addEventListener("click", fecharCarrinhoPanel);

listaCarrinho.addEventListener("click", (e) => {
  const index = e.target.dataset.remove;

  if (index !== undefined) {
    carrito = eliminarDelCarrito(carrito, Number(index));
    actualizarCarrito();
  }
});

btnFinalizar.addEventListener("click", () => {
  if (carrito.length === 0) {
    alert("O carrinho está vazio.");
    return;
  }

  alert("Compra simulada com sucesso. Obrigado pelo seu interesse.");
  carrito = [];
  actualizarCarrito();
  fecharCarrinhoPanel();
});

btnAbrirAuth.addEventListener("click", abrirAuth);
cerrarModalAuth.addEventListener("click", fecharAuth);
modalAuth.addEventListener("click", (e) => {
  if (e.target === modalAuth) fecharAuth();
});

tabLogin.addEventListener("click", mostrarLogin);
tabRegistro.addEventListener("click", mostrarRegistro);

btnLogin.addEventListener("click", () => {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  mensajeLogin.textContent = validarLogin(email, password);
});

btnRegistro.addEventListener("click", () => {
  const nombre = document.getElementById("registroNombre").value.trim();
  const email = document.getElementById("registroEmail").value.trim();
  const password = document.getElementById("registroPassword").value.trim();

  mensajeRegistro.textContent = validarRegistro(nombre, email, password);
});

formContacto.addEventListener("submit", (e) => {
  e.preventDefault();

  const datos = {
    nombre: document.getElementById("nombre").value.trim(),
    email: document.getElementById("email").value.trim(),
    telefono: document.getElementById("telefono").value.trim(),
    interes: document.getElementById("interes").value,
    presupuesto: document.getElementById("presupuesto").value,
    mensaje: document.getElementById("mensaje").value.trim()
  };

  mensajeContacto.textContent = validarContacto(datos);
});

btnComprarPack.addEventListener("click", () => {
  const pack = {
    id: 999,
    nombre: "Pack Creator Pro Canon",
    precio: 2999,
    imagen:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80"
  };

  carrito = agregarAlCarrito(carrito, pack);
  actualizarCarrito();
  abrirCarrinho();
});

renderGaleria(imagenesGaleria, galeriaGrid);
actualizarVistaProductos();
actualizarCarrito();
mostrarLogin();