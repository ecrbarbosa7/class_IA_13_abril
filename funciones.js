export function renderProductos(productos, contenedor) {
  contenedor.innerHTML = productos
    .map(
      (producto) => `
        <article class="product-card">
          <div class="product-image">
            <img src="${producto.imagen}" alt="${producto.nombre}">
          </div>
          <div class="product-body">
            <span class="product-category">${producto.categoria}</span>
            <h4 class="product-title">${producto.nombre}</h4>
            <div class="product-price">${producto.precio}€</div>
            <p class="product-desc">${producto.descripcionCorta}</p>
            <div class="product-actions">
              <button class="btn btn-outline btn-small" data-detalle="${producto.id}">
                Ver detalhes
              </button>
              <button class="btn btn-gold btn-small" data-comprar="${producto.id}">
                Comprar
              </button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

export function filtrarProductos(productos, categoria, textoBusqueda) {
  return productos.filter((producto) => {
    const coincideCategoria =
      categoria === "todos" || producto.categoria === categoria;

    const coincideTexto =
      producto.nombre.toLowerCase().includes(textoBusqueda.toLowerCase()) ||
      producto.descripcionCorta.toLowerCase().includes(textoBusqueda.toLowerCase());

    return coincideCategoria && coincideTexto;
  });
}

export function abrirModalProducto(producto, contenedorModal, modal) {
  contenedorModal.innerHTML = `
    <div class="modal-product-content">
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <div class="modal-product-info">
        <p class="eyebrow">${producto.categoria}</p>
        <h3>${producto.nombre}</h3>
        <div class="product-price">${producto.precio}€</div>
        <p>${producto.descripcionLarga}</p>

        <ul class="specs">
          ${producto.caracteristicas.map((item) => `<li>${item}</li>`).join("")}
        </ul>

        <button class="btn btn-gold" data-modal-comprar="${producto.id}">
          Comprar agora
        </button>
      </div>
    </div>
  `;
  modal.classList.remove("hidden");
}

export function cerrarModal(modal) {
  modal.classList.add("hidden");
}

export function agregarAlCarrito(carrito, producto) {
  return [...carrito, producto];
}

export function eliminarDelCarrito(carrito, index) {
  return carrito.filter((_, i) => i !== index);
}

export function renderCarrito(carrito, contenedor, totalElemento, contadorElemento) {
  if (carrito.length === 0) {
    contenedor.innerHTML = `<p class="empty-cart">O teu carrinho está vazio.</p>`;
    totalElemento.textContent = "0€";
    contadorElemento.textContent = "0";
    return;
  }

  contenedor.innerHTML = carrito
    .map(
      (item, index) => `
        <div class="cart-item">
          <img src="${item.imagen}" alt="${item.nombre}">
          <div>
            <h4>${item.nombre}</h4>
            <p>${item.precio}€</p>
          </div>
          <button class="remove-btn" data-remove="${index}">×</button>
        </div>
      `
    )
    .join("");

  const total = carrito.reduce((acc, item) => acc + item.precio, 0);
  totalElemento.textContent = `${total}€`;
  contadorElemento.textContent = carrito.length;
}

export function renderGaleria(imagenes, contenedor) {
  contenedor.innerHTML = imagenes
    .map(
      (imagen) => `
        <div class="gallery-item">
          <img src="${imagen}" alt="Galeria Canon">
        </div>
      `
    )
    .join("");
}

export function validarLogin(email, password) {
  if (!email || !password) {
    return "Preenche email e password.";
  }

  if (!email.includes("@")) {
    return "Email inválido.";
  }

  if (password.length < 6) {
    return "A password deve ter pelo menos 6 caracteres.";
  }

  return "Login válido. Bem-vindo.";
}

export function validarRegistro(nombre, email, password) {
  if (!nombre || !email || !password) {
    return "Preenche todos os campos do registo.";
  }

  if (nombre.length < 2) {
    return "O nome é demasiado curto.";
  }

  if (!email.includes("@")) {
    return "Email inválido.";
  }

  if (password.length < 6) {
    return "A password deve ter pelo menos 6 caracteres.";
  }

  return "Conta criada com sucesso.";
}

export function validarContacto(datos) {
  const { nombre, email, telefono, interes, presupuesto, mensaje } = datos;

  if (!nombre || !email || !telefono || !interes || !presupuesto || !mensaje) {
    return "Preenche todos os campos do formulário.";
  }

  if (!email.includes("@")) {
    return "O email não é válido.";
  }

  if (telefono.length < 9) {
    return "O telefone não parece válido.";
  }

  if (mensaje.length < 10) {
    return "A mensagem é demasiado curta.";
  }

  return "Pedido enviado com sucesso. Entraremos em contacto brevemente.";
}