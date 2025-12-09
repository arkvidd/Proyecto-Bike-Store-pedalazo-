// ===============================
// VARIABLES GLOBALES
// ===============================
const API_URL = 'http://localhost:3000/api';
let cart = [];
let cartCount = 0;
let totalPrice = 0;
let currentUser = JSON.parse(localStorage.getItem('pedalazo_current_user')) || null;
let token = localStorage.getItem('token') || null;

// ===============================
// NAVEGACIÓN ENTRE PÁGINAS
// ===============================
function navigateTo(page) {
  document.getElementById('home-page').style.display = 'none';
  document.getElementById('bicicletas-page').style.display = 'none';
  document.getElementById('accesorios-page').style.display = 'none';
  document.getElementById('perfil-page').style.display = 'none';

  document.querySelectorAll('.nav-button').forEach(b => b.classList.remove('active'));

  if (page === 'home') {
    document.getElementById('home-page').style.display = 'block';
    document.querySelectorAll('.nav-button')[0].classList.add('active');
  } else if (page === 'bicicletas') {
    document.getElementById('bicicletas-page').style.display = 'block';
    document.querySelectorAll('.nav-button')[1].classList.add('active');
    cargarProductos(); 
  } else if (page === 'accesorios') {
    document.getElementById('accesorios-page').style.display = 'block';
    document.querySelectorAll('.nav-button')[2].classList.add('active');
  } else if (page === 'perfil') {
    if (currentUser) {
      document.getElementById('perfil-page').style.display = 'block';
      document.getElementById('profileNavButton').classList.add('active');
      loadProfileData();
    } else toggleAuthModal();
  }
}

// ===============================
// MODAL DE AUTENTICACIÓN
// ===============================
function toggleAuthModal() {
  const modal = document.getElementById('authModal');
  if (currentUser) return navigateTo('perfil');
  modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

function switchAuthTab(tab) {
  document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));

  if (tab === 'login') {
    document.getElementById('loginForm').classList.add('active');
    document.querySelectorAll('.auth-tab')[0].classList.add('active');
  } else {
    document.getElementById('registerForm').classList.add('active');
    document.querySelectorAll('.auth-tab')[1].classList.add('active');
  }
}

// ===============================
// REGISTRO Y LOGIN CON BACKEND
// ===============================

// 🔹 Registro en el backend
async function registerUser(name, email, password) {
  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre: name,
        apellido: '',
        correo: email,
        contraseña: password,
        telefono: '0000000000',
        id_rol: 2
      })
    });

    const data = await response.json();
    if (response.ok) {
      showToast('Registro exitoso ✅', 'success');
      return true;
    } else {
      showToast(data.message || 'Error al registrarse ❌', 'error');
      return false;
    }
  } catch (err) {
    showToast('Error de conexión con el servidor', 'error');
    console.error(err);
    return false;
  }
}

// 🔹 Login usando JWT del backend
async function loginUser(email, password) {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ correo: email, contraseña: password })
    });

    const data = await response.json();
    if (response.ok && data.token) {
      token = data.token;
      localStorage.setItem('token', token);
      currentUser = data.user;
      localStorage.setItem('pedalazo_current_user', JSON.stringify(currentUser));
      updateUIForLoggedInUser();
      toggleAuthModal();
      showToast(`¡Bienvenido, ${data.user.nombre}!`, 'success');
      return true;
    } else {
      showToast(data.message || 'Credenciales incorrectas ❌', 'error');
      return false;
    }
  } catch (err) {
    showToast('Error de conexión con el servidor', 'error');
    console.error(err);
    return false;
  }
}

// Cerrar sesión
function logout() {
  currentUser = null;
  token = null;
  localStorage.removeItem('token');
  localStorage.removeItem('pedalazo_current_user');
  updateUIForLoggedOutUser();
  navigateTo('home');
  showToast('Sesión cerrada correctamente 👋', 'info');
}

// ===============================
// PERFIL DE USUARIO
// ===============================
function updateUIForLoggedInUser() {
  document.getElementById('authButton').style.display = 'none';
  document.getElementById('logoutButton').style.display = 'block';
  document.getElementById('profileNavButton').style.display = 'block';
}

function updateUIForLoggedOutUser() {
  document.getElementById('authButton').style.display = 'block';
  document.getElementById('logoutButton').style.display = 'none';
  document.getElementById('profileNavButton').style.display = 'none';
}

function loadProfileData() {
  if (currentUser) {
    document.getElementById('profileName').textContent = currentUser.nombre;
    document.getElementById('profileEmail').textContent = currentUser.correo;
    document.getElementById('profileDate').textContent = 'Cuenta verificada ✔️';
  }
}

// ===============================
// PRODUCTOS 
// ===============================
async function cargarProductos() {
  try {
    const response = await fetch(`${API_URL}/productos`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const productos = await response.json();

    const container = document.querySelector('#bicicletas-page .product-grid');
    container.innerHTML = '';

    productos.forEach(p => {
      const card = document.createElement('div');
      card.classList.add('product-card');
      card.innerHTML = `
        <div class="product-image"><img src="/FrontEnd/img/bicicletas/${p.imagen}" alt="${p.nombre}" /></div>
        <div class="product-name">${p.nombre}</div>
        <div class="product-description">${p.descripcion}</div>
        <div class="product-price">$${p.precio_producto}</div>
        <div class="product-stock">Stock: ${p.stock}</div>
        <button class="product-button"
          onclick="addToCart('${p.nombre}', ${p.precio_producto}, ${p.stock})">
          Agregar al carrito
        </button>
      `;
      container.appendChild(card);
    });
  } catch (error) {
    console.error('Error al obtener productos:', error);
    showToast('Error al cargar productos del servidor', 'error');
  }
}

// ===============================
// CARRITO DE COMPRAS 
// ===============================
function addToCart(productName, productPrice, productStock) {
    const existingItem = cart.find(item => item.name === productName);

    if (existingItem) {
        if (existingItem.quantity >= productStock) {
            showToast(`No puedes agregar más. Stock máximo: ${productStock}`, "error");
            return;
        }
        existingItem.quantity += 1;
        existingItem.totalPrice = existingItem.quantity * existingItem.unitPrice;
        existingItem.stock = productStock;
    } else {
        cart.push({
            name: productName,
            unitPrice: productPrice,
            quantity: 1,
            totalPrice: productPrice,
            stock: productStock
        });
    }

    updateCartTotals();
    updateCartDisplay();
    showToast(`¡${productName} agregado al carrito!`, "success");
}

// ===============================
// ACTUALIZAR TOTALES
// ===============================
function updateCartTotals() {
  const cart = JSON.parse(localStorage.getItem('pedalazo_cart')) || [];
  cartCount = cart.reduce((t, i) => t + i.quantity, 0);
  totalPrice = cart.reduce((t, i) => t + i.totalPrice, 0);
  document.querySelector('.cart-count').textContent = cartCount;
}

// Función para mostrar/ocultar el carrito
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('active');
}

// Función para agregar productos al carrito
function addToCart(productName, productPrice) {
    // Verificar si el producto ya está en el carrito
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        // Si ya existe, aumentar la cantidad
        existingItem.quantity += 1;
        existingItem.totalPrice = existingItem.quantity * existingItem.unitPrice;
    } else {
        // Si no existe, agregar nuevo producto
        cart.push({
            name: productName,
            unitPrice: productPrice,
            quantity: 1,
            totalPrice: productPrice
        });
    }
    
    // Recalcular totales
    updateCartTotals();
    
    // Actualizar visualización del carrito
    updateCartDisplay();
    
    // Mostrar mensaje de confirmación
    showToast(`¡${productName} agregado al carrito!`, "success");
}

// Función para aumentar cantidad de producto
function increaseQuantity(index) {
    const item = cart[index];

    if (item.quantity >= item.stock) {
        showToast(`Solo hay ${item.stock} unidades disponibles`, "error");
        return;
    }

    item.quantity += 1;
    item.totalPrice = item.quantity * item.unitPrice;
    updateCartTotals();
    updateCartDisplay();
}

// Función para disminuir cantidad de producto
function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
        cart[index].totalPrice = cart[index].quantity * cart[index].unitPrice;
    } else {
        removeFromCart(index);
        return;
    }
    updateCartTotals();
    updateCartDisplay();
}

// Función para eliminar productos del carrito
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartTotals();
    updateCartDisplay();
}

// Función para actualizar totales del carrito
function updateCartTotals() {
    cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    totalPrice = cart.reduce((total, item) => total + item.totalPrice, 0);
    
    // Actualizar contador del carrito
    document.querySelector('.cart-count').textContent = cartCount;
}

// Función para actualizar la visualización del carrito
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    cartItems.innerHTML = '';

    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';

        cartItem.innerHTML = `
            <div class="cart-item-image">
                <i class="fas fa-box"></i>
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.unitPrice.toLocaleString()} c/u</div>
                <div class="cart-item-stock">Stock disponible: ${item.stock}</div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="decreaseQuantity(${index})">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="increaseQuantity(${index})">+</button>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${index})">
                        <i class="fas fa-trash"></i> Eliminar
                    </button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = `Total: $${totalPrice.toLocaleString()}`;
}

// Función para procesar la compra
function checkout() {
    if (cart.length === 0) {
        showToast('Tu carrito está vacío', "error");
        return;
    }
    
    if (!currentUser) {
        showToast('Por favor inicia sesión para realizar tu compra.', "info");
        toggleAuthModal();
        return;
    }
    
    showToast(`¡Gracias por tu compra, ${currentUser.name}!`, "success");
    
    // Vaciar carrito
    cart = [];
    updateCartTotals();
    updateCartDisplay();
    
    // Cerrar carrito
    toggleCart();
}

// ===============================
// MANTENER DATOS AL RECARGAR
// ===============================
document.addEventListener('DOMContentLoaded', () => {
  updateCartDisplay();
  updateCartTotals();
});


// ===============================
// EVENTOS
// ===============================
document.addEventListener('DOMContentLoaded', function () {
  if (currentUser) updateUIForLoggedInUser();
  else updateUIForLoggedOutUser();

  document.getElementById('registerFormElement').addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const pass = document.getElementById('registerPassword').value;
    const confirm = document.getElementById('registerConfirmPassword').value;
    if (pass !== confirm) return showToast('Las contraseñas no coinciden', 'error');
    if (await registerUser(name, email, pass)) showToast('Usuario registrado correctamente', 'success');
  });

  document.getElementById('loginFormElement').addEventListener('submit', async e => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPassword').value;
    await loginUser(email, pass);
  });

  document.getElementById('logoutButton').addEventListener('click', logout);

  navigateTo('home');
});

// ===============================
// TOAST (sin cambios visuales)
// ===============================
function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.classList.add("toast", type);
  toast.innerHTML = `
    <i class="fas ${
      type === "success" ? "fa-check-circle" :
      type === "error" ? "fa-times-circle" : "fa-info-circle"
    }"></i> ${message}
  `;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// ===============================
// EDITAR PERFIL — INTEGRACIÓN 
// ===============================

/**
 * Abre el modal de editar perfil y llena los campos con currentUser.
 * Este nombre coincide con el onclick="showEditProfile()" del HTML.
 */
function showEditProfile() {
  if (!currentUser) {
    showToast('Debes iniciar sesión para editar tu perfil', 'error');
    return;
  }

  // Llenar inputs existentes en el HTML
  const inputName = document.getElementById('editName');
  const inputEmail = document.getElementById('editEmail');
  const inputPassword = document.getElementById('editPassword');

  if (inputName) inputName.value = currentUser.nombre || '';
  if (inputEmail) inputEmail.value = currentUser.correo || '';
  if (inputPassword) inputPassword.value = '';

  const modal = document.getElementById('editProfileModal');
  if (modal) modal.style.display = 'flex';
}

/**
 * Cierra el modal de editar perfil.
 * Este nombre coincide con el onclick="closeEditProfile()" del HTML.
 */
function closeEditProfile() {
  const modal = document.getElementById('editProfileModal');
  if (modal) modal.style.display = 'none';

  const inputPassword = document.getElementById('editPassword');
  if (inputPassword) inputPassword.value = '';
}

/**
 * Handler para enviar la actualización de perfil al backend.
 * Usa la ruta PUT /api/usuarios/update/:id_usuario (si tu backend usa otra ruta,
 * cambia la URL abajo para que coincida).
 */
async function handleEditProfileSubmit(e) {
  e.preventDefault();

  if (!currentUser) {
    showToast('Debes iniciar sesión', 'error');
    return;
  }

  const nombre = (document.getElementById('editName') || { value: '' }).value.trim();
  const correo = (document.getElementById('editEmail') || { value: '' }).value.trim();
  const nuevaContrasena = (document.getElementById('editPassword') || { value: '' }).value;

  if (!nombre || !correo) {
    showToast('Nombre y correo son obligatorios', 'error');
    return;
  }

  // Preparar payload según lo que tu backend espere.
  // Aquí mandamos nombre y correo; si envías contraseña sólo si está llena.
  const payload = { nombre, correo };
  if (nuevaContrasena && nuevaContrasena.length > 0) {
    // Algunos backends esperan 'contraseña' en vez de 'password' — ajusta si hace falta.
    payload.contraseña = nuevaContrasena;
  }

  try {
    // URL de ejemplo: /api/usuarios/update/:id (ajusta si tu backend usa otra)
    const url = `${API_URL}/usuarios/${currentUser.id || currentUser.id_usuario}`;


    const res = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        // si tu backend usa JWT:
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json().catch(() => ({}));

    if (res.ok) {
      // Actualizar currentUser en memoria y en localStorage
      currentUser = {
        ...currentUser,
        nombre,
        correo
      };
      localStorage.setItem('pedalazo_current_user', JSON.stringify(currentUser));

      // Refrescar UI
      loadProfileData();
      showToast(data.message || 'Perfil actualizado correctamente', 'success');
      closeEditProfile();
    } else {
      // Mostrar mensaje de error provisto por el backend si existe
      const msg = data.message || data.error || 'Error al actualizar perfil';
      showToast(msg, 'error');
      console.error('Error al actualizar perfil:', data);
    }
  } catch (err) {
    console.error('Excepción al actualizar perfil:', err);
    showToast('Error de conexión con el servidor', 'error');
  }
}

/**
 * Conectar submit del formulario existente (#editProfileForm) al handler.
 * También cerramos modal si se hace clic fuera del contenido.
 */
(function wireEditProfile() {
  // conectar submit
  const form = document.getElementById('editProfileForm');
  if (form) {
    form.addEventListener('submit', handleEditProfileSubmit);
  } else {
    // si el form no existe logueamos para depuración
    console.warn('Editar perfil: no se encontró #editProfileForm en el DOM');
  }

  // cerrar al hacer click fuera del modal-content
  const modal = document.getElementById('editProfileModal');
  if (modal) {
    modal.addEventListener('click', (ev) => {
      if (ev.target === modal) closeEditProfile();
    });
  }
})();
