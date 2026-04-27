const products = [
  { id: 1, name: 'Arduino UNO R3', category: 'arduino', price: 799, originalPrice: 999, image: 'Arduino UNO.webp', description: 'Microcontroller board based on ATmega328P', rating: 5 },
  { id: 2, name: 'Arduino Mega 2560', category: 'arduino', price: 1299, originalPrice: 1599, image: 'Arduino mega.webp', description: 'High-performance microcontroller with 54 I/O pins', rating: 5 },
  { id: 3, name: 'Arduino Nano', category: 'arduino', price: 599, originalPrice: 799, image: 'arduino nano.webp', description: 'Compact Arduino board for small projects', rating: 5 },
  { id: 4, name: 'Arduino Mini', category: 'arduino', price: 499, originalPrice: 699, image: 'Arduino mini.webp', description: 'Ultra-compact microcontroller board', rating: 4 },
  { id: 5, name: 'Arduino Leonardo', category: 'arduino', price: 899, originalPrice: 1199, image: 'Arduino leonardo.webp', description: 'Built-in USB connectivity microcontroller', rating: 5 },
  { id: 6, name: 'Raspberry Pi 3 Model B+', category: 'raspberry', price: 3499, originalPrice: 4299, image: 'RASPBERRY Pi 3 MODEL B+.webp', description: 'Complete small computer with WiFi and Bluetooth', rating: 5 },
  { id: 7, name: 'Raspberry Pi Zero W', category: 'raspberry', price: 1999, originalPrice: 2499, image: 'RASPBERRY Pi Zero W.webp', description: 'Ultra-compact Raspberry Pi with WiFi', rating: 5 },
  { id: 8, name: 'Raspberry Pi Pico', category: 'raspberry', price: 799, originalPrice: 999, image: 'RASPBERRY Pi pico.webp', description: 'Low-cost microcontroller board with RP2040', rating: 4 },
  { id: 9, name: 'ESP32 DEVKIT', category: 'esp', price: 699, originalPrice: 899, image: 'ESP32 DEVKIT.webp', description: 'WiFi and Bluetooth enabled development board', rating: 5 },
  { id: 10, name: 'ESP-32S NodeMCU', category: 'esp', price: 649, originalPrice: 849, image: 'ESP-32S NodeMCU.webp', description: 'Popular IoT microcontroller board', rating: 5 },
  { id: 11, name: 'Ultrasonic Sensors', category: 'sensors', price: 249, originalPrice: 349, image: 'Ultrasonic sensors.webp', description: 'Non-contact distance measurement sensor', rating: 4 },
  { id: 12, name: 'Humidity Sensors', category: 'sensors', price: 299, originalPrice: 399, image: 'Humidity Sensors.webp', description: 'Accurate temperature and humidity sensor', rating: 5 },
  { id: 13, name: 'Gas Sensors', category: 'sensors', price: 599, originalPrice: 799, image: 'GAS Sensors.webp', description: 'Multi-gas detection sensor module', rating: 4 },
  { id: 14, name: 'LDR Sensors', category: 'sensors', price: 199, originalPrice: 299, image: 'LDR Sensors.webp', description: 'Light intensity detection sensor', rating: 4 },
  { id: 15, name: 'Rain Sensors', category: 'sensors', price: 349, originalPrice: 499, image: 'Rain sensors.webp', description: 'Detects rain drops and moisture', rating: 4 },
  { id: 16, name: 'Soil Moisture Sensors', category: 'sensors', price: 199, originalPrice: 299, image: 'Soil Moisture Sensors.webp', description: 'Measures soil moisture levels', rating: 5 },
  { id: 17, name: 'Touch Sensors', category: 'sensors', price: 149, originalPrice: 249, image: 'Touch Sensors.webp', description: 'Capacitive touch detection sensor', rating: 4 },
  { id: 18, name: 'Alcohol Sensors', category: 'sensors', price: 699, originalPrice: 899, image: 'Alcohol Sensors.webp', description: 'Alcohol vapor detection sensor', rating: 4 },
  { id: 19, name: 'Water Flow Sensors', category: 'sensors', price: 399, originalPrice: 549, image: 'water flow sensors.webp', description: 'Measures water flow rate', rating: 4 },
  { id: 20, name: '1 Channel Relay Module', category: 'relay', price: 199, originalPrice: 299, image: '1 channel Relay Module.webp', description: 'Single channel relay control module', rating: 4 },
  { id: 21, name: '2 Channel Relay Module', category: 'relay', price: 299, originalPrice: 449, image: '2 channel Relay Module.webp', description: 'Dual channel relay control module', rating: 5 },
  { id: 22, name: '3 Channel Relay Module', category: 'relay', price: 349, originalPrice: 499, image: '3 channel Relay Module.webp', description: 'Three channel relay control module', rating: 4 },
  { id: 23, name: '8 Channel Relay Module', category: 'relay', price: 499, originalPrice: 699, image: '8 channel Relay Module.webp', description: 'Eight channel relay control module', rating: 5 },
  { id: 24, name: '14 Channel Relay Module', category: 'relay', price: 799, originalPrice: 1099, image: '14channel Relay Module.webp', description: 'Fourteen channel relay control module', rating: 4 },
  { id: 25, name: 'Male to Male Jumper Wires', category: 'jumper-wires', price: 149, originalPrice: 249, image: 'Male to Male.webp', description: '40 piece male to male jumper wires', rating: 5 },
  { id: 26, name: 'Male to Female Jumper Wires', category: 'jumper-wires', price: 149, originalPrice: 249, image: 'Male to Female.webp', description: '40 piece male to female jumper wires', rating: 5 },
  { id: 27, name: 'Female to Female Jumper Wires', category: 'jumper-wires', price: 149, originalPrice: 249, image: 'Female to Female.webp', description: '40 piece female to female jumper wires', rating: 5 },
  { id: 28, name: 'Probe Wires', category: 'jumper-wires', price: 199, originalPrice: 299, image: 'probe wire.jpg', description: 'High-quality probe wires for multimeter', rating: 4 },
  { id: 29, name: 'LCD Display 16x2', category: 'display', price: 399, originalPrice: 549, image: 'LCD Display.jpg', description: '16x2 character LCD display module', rating: 5 },
  { id: 30, name: 'WeMos OLED Display', category: 'display', price: 599, originalPrice: 799, image: 'WeMos OLED.webp', description: '128x64 OLED display module', rating: 4 },
  { id: 31, name: 'Raspberry Pi 1 Model A+', category: 'raspberry', price: 1499, originalPrice: 1999, image: 'RASPBERRY Pi 1 MODEL A+.webp', description: 'Entry-level Raspberry Pi single-core processor', rating: 4 },
  { id: 32, name: 'Raspberry Pi 1 Model B+', category: 'raspberry', price: 1799, originalPrice: 2299, image: 'RASPBERRY Pi 1 MODEL B+.webp', description: 'Classic Raspberry Pi with enhanced I/O', rating: 4 },
  { id: 33, name: 'Raspberry Pi 2 Model B', category: 'raspberry', price: 2299, originalPrice: 2999, image: 'RASPBERRY Pi 2 MODEL B.webp', description: 'Quad-core Raspberry Pi for demanding projects', rating: 5 },
  { id: 34, name: 'Raspberry Pi 3 Model B', category: 'raspberry', price: 2799, originalPrice: 3599, image: 'RASPBERRY Pi 3 MODEL B.webp', description: 'With dual-core WiFi and Bluetooth', rating: 5 },
  { id: 35, name: 'Raspberry Pi Zero', category: 'raspberry', price: 1299, originalPrice: 1699, image: 'RASPBERRY Pi Zero.webp', description: 'Ultra-compact single-core processor', rating: 4 },
  { id: 36, name: 'ESP32 Generic', category: 'esp', price: 549, originalPrice: 749, image: 'esp32.webp', description: 'Standard ESP32 WiFi and Bluetooth module', rating: 5 },
  { id: 37, name: 'ESP32 Thing', category: 'esp', price: 749, originalPrice: 999, image: 'ESP32 Thing.webp', description: 'Versatile ESP32 development board', rating: 5 },
  { id: 38, name: 'HUZZAH32', category: 'esp', price: 1199, originalPrice: 1599, image: 'HUZZAH32.webp', description: 'Feature-rich ESP32 development board', rating: 5 },
  { id: 39, name: 'WEMOS LOLIN32', category: 'esp', price: 699, originalPrice: 899, image: 'WEMOS LOLIN 32.webp', description: 'Compact WiFi development board', rating: 5 },
  { id: 40, name: 'Logic Level Converter', category: 'components', price: 299, originalPrice: 449, image: 'OIP.webp', description: 'Bidirectional level shifting circuit', rating: 4 },
  { id: 41, name: 'FTDI USB Serial Converter', category: 'components', price: 499, originalPrice: 699, image: 'OIP (1).webp', description: 'USB to serial communication module', rating: 5 },
  { id: 42, name: 'IR Sensor Module', category: 'sensors', price: 199, originalPrice: 299, image: 'IR sensors.jpg', description: 'Infrared obstacle detection sensor for robotics', rating: 4 },
  { id: 43, name: 'OLED Display 0.96"', category: 'display', price: 649, originalPrice: 849, image: 'WeMos OLED.webp', description: 'Compact high-contrast OLED display module', rating: 5 },
  { id: 44, name: 'I2C LCD Module', category: 'display', price: 199, originalPrice: 299, image: 'LCD Display.jpg', description: 'I2C adapter for easy 16x2 LCD interfacing', rating: 4 },
  { id: 45, name: 'Breadboard Power Supply', category: 'components', price: 349, originalPrice: 499, image: 'OIP.webp', description: 'Dual voltage module for solderless breadboards', rating: 4 },
  { id: 46, name: 'IR Receiver Module', category: 'sensors', price: 299, originalPrice: 399, image: 'IR Receiver.webp', description: 'Infrared receiver module for remote control projects', rating: 4 },
  { id: 47, name: 'Heart Beat Sensor', category: 'sensors', price: 449, originalPrice: 599, image: 'heart beat sensors.webp', description: 'Pulse sensor for health and fitness applications', rating: 4 },
  { id: 48, name: 'Opto Speed Sensor', category: 'sensors', price: 349, originalPrice: 499, image: 'Opto Speed sensors.webp', description: 'Optical speed detection sensor for motors and robotics', rating: 4 },
  { id: 49, name: 'PIR Motion Sensor', category: 'sensors', price: 399, originalPrice: 549, image: 'PIR Motion sensors.webp', description: 'Passive infrared motion sensor for security systems', rating: 5 },
  { id: 50, name: 'Proximity Sensor', category: 'sensors', price: 299, originalPrice: 399, image: 'proximity sensors.webp', description: 'Non-contact proximity sensor for automation projects', rating: 4 },
  { id: 51, name: 'Sound Sensor', category: 'sensors', price: 249, originalPrice: 349, image: 'sound sensors.webp', description: 'Microphone-based sound sensor for audio triggering', rating: 4 },
];

const STORAGE_KEY = 'electrohub-cart-v1';
let filteredProducts = [...products];

const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const priceFilter = document.getElementById('price-filter');
const productsGrid = document.getElementById('products-grid');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const paymentModal = document.getElementById('payment-modal');
const paymentTotal = document.getElementById('payment-total');
const paymentTabs = document.querySelectorAll('.payment-tab');
const paymentMethod = document.getElementById('payment-method');
const paymentQRCodeText = document.getElementById('payment-qr-text');
const paymentQRCodeImg = document.getElementById('payment-qr-img');
const cardNumber = document.getElementById('card-number');
const cardExpiry = document.getElementById('card-expiry');
const cardCvc = document.getElementById('card-cvc');
const cardName = document.getElementById('card-name');
const cardForm = document.getElementById('card-form');
const upiPanel = document.getElementById('upi-panel');
const payNowBtn = document.getElementById('pay-now-btn');
const cancelPaymentBtn = document.getElementById('cancel-payment-btn');
const buyerName = document.getElementById('buyer-name');
const buyerEmail = document.getElementById('buyer-email');
const buyerPhone = document.getElementById('buyer-phone');
const contactForm = document.getElementById('contact-form');
const contactName = document.getElementById('contact-name');
const contactEmail = document.getElementById('contact-email');
const contactMessage = document.getElementById('contact-message');
const toast = document.getElementById('toast');
const cartCount = document.getElementById('cart-count');
const categoryButtons = document.querySelectorAll('.category-card');
const closeButtons = document.querySelectorAll('.close');
const navCloseBtn = document.getElementById('nav-close');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const adminLoginBtn = document.getElementById('admin-login-btn');
const adminLoginModal = document.getElementById('admin-login-modal');
const adminLoginForm = document.getElementById('admin-login-form');
const adminUsername = document.getElementById('admin-username');
const adminPassword = document.getElementById('admin-password');
const adminDashboardModal = document.getElementById('admin-dashboard-modal');
const adminDashboardContent = document.getElementById('admin-dashboard-content');
const adminLogoutBtn = document.getElementById('admin-logout-btn');
const downloadPaymentsBtn = document.getElementById('download-payments-btn');

let paymentHistory = [];

const state = {
  cart: [],
};

function init() {
  loadCart();
  loadPaymentHistory();
  displayProducts();
  updateCartCount();
  setupEventListeners();
}

function setupEventListeners() {
  searchInput.addEventListener('input', filterProducts);
  categoryFilter.addEventListener('change', filterProducts);
  priceFilter.addEventListener('change', filterProducts);
  cartBtn.addEventListener('click', openCart);
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
  if (navCloseBtn) {
    navCloseBtn.addEventListener('click', closeNav);
  }
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));
  closeButtons.forEach(button => button.addEventListener('click', closeAllModals));
  if (adminLoginBtn) {
    adminLoginBtn.addEventListener('click', openAdminLogin);
  }
  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', handleAdminLogin);
  }
  if (contactForm) {
    contactForm.addEventListener('submit', handleFeedbackSubmit);
  }
  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener('click', closeAdminDashboard);
  }
  if (downloadPaymentsBtn) {
    downloadPaymentsBtn.addEventListener('click', downloadPaymentHistoryPDF);
  }
  if (adminLoginModal) {
    adminLoginModal.addEventListener('click', (event) => {
      if (event.target === adminLoginModal) {
        adminLoginModal.classList.add('hidden');
      }
    });
  }
  if (adminDashboardModal) {
    adminDashboardModal.addEventListener('click', (event) => {
      if (event.target === adminDashboardModal) {
        adminDashboardModal.classList.add('hidden');
      }
    });
  }
  checkoutBtn.addEventListener('click', openPayment);
  paymentTabs.forEach(button => button.addEventListener('click', () => setPaymentMethod(button.dataset.method)));
  paymentMethod.addEventListener('change', updatePaymentQRCode);
  payNowBtn.addEventListener('click', completePayment);
  cancelPaymentBtn.addEventListener('click', closePayment);
  cartModal.addEventListener('click', (event) => {
    if (event.target === cartModal) {
      closeCart();
    }
  });
  paymentModal.addEventListener('click', (event) => {
    if (event.target === paymentModal) {
      closePayment();
    }
  });
  categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      categoryFilter.value = category;
      filterProducts();
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
  });
  productsGrid.addEventListener('click', (event) => {
    const button = event.target.closest('.btn-add-cart');
    if (button) {
      const productId = Number(button.dataset.productId);
      addToCart(productId);
    }
  });
}

function displayProducts() {
  productsGrid.innerHTML = '';

  if (filteredProducts.length === 0) {
    productsGrid.innerHTML = '<p class="empty-state">No products found. Try a different search or filter.</p>';
    return;
  }

  filteredProducts.forEach(product => {
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    const starMarkup = renderRating(product.rating);
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image.split('/').map(segment => encodeURIComponent(segment)).join('/')}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-body">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-rating">${starMarkup} <span>${product.rating.toFixed(1)}</span></div>
        <div class="product-price">
          <span class="price-current">₹${product.price}</span>
          <span class="price-original">₹${product.originalPrice}</span>
          <span class="discount-badge">${discount}% OFF</span>
        </div>
        <button class="btn-add-cart" data-product-id="${product.id}">Add to Cart</button>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

function renderRating(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating - fullStars >= 0.5;
  let markup = '';

  for (let i = 0; i < 5; i += 1) {
    if (i < fullStars) {
      markup += '★';
    } else {
      markup += '☆';
    }
  }

  return `<span class="stars">${markup}</span>`;
}

function filterProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const selectedPrice = priceFilter.value;

  filteredProducts = products.filter(product => {
    const matchesText = product.name.toLowerCase().includes(searchTerm) || product.description.toLowerCase().includes(searchTerm);
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    const matchesPrice = !selectedPrice || checkPriceRange(product.price, selectedPrice);
    return matchesText && matchesCategory && matchesPrice;
  });

  displayProducts();
}

function checkPriceRange(price, priceRange) {
  switch (priceRange) {
    case '0-500': return price <= 500;
    case '500-1000': return price > 500 && price <= 1000;
    case '1000-5000': return price > 1000 && price <= 5000;
    case '5000+': return price > 5000;
    default: return true;
  }
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  const existing = state.cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartCount();
  showToast(`${product.name} added to cart.`);
}

function updateCartCount() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalCount;
}

function openCart() {
  renderCartItems();
  cartModal.classList.remove('hidden');
}

function closeCart() {
  cartModal.classList.add('hidden');
}

function closePayment() {
  paymentModal.classList.add('hidden');
}

function closeNav() {
  navLinks.classList.remove('active');
}

function closeAllModals() {
  closeCart();
  closePayment();
  closeAdminLogin();
  closeAdminDashboard();
}

function openAdminLogin() {
  adminLoginModal.classList.remove('hidden');
}

function closeAdminLogin() {
  adminLoginModal.classList.add('hidden');
}

function storeFeedback(feedback) {
  const stored = localStorage.getItem('electrohub-feedback');
  const feedbackItems = stored ? JSON.parse(stored) : [];
  feedbackItems.unshift(feedback);
  localStorage.setItem('electrohub-feedback', JSON.stringify(feedbackItems));
}

function handleFeedbackSubmit(event) {
  event.preventDefault();

  const name = contactName.value.trim();
  const email = contactEmail.value.trim();
  const message = contactMessage.value.trim();

  if (!name || !email || !message) {
    showToast('Please fill in all fields before sending your message.');
    return;
  }

  const feedback = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    name,
    email,
    message,
  };

  storeFeedback(feedback);
  contactForm.reset();
  showToast('Your message has been saved. Thank you for your feedback!');
}

function openAdminDashboard() {
  updateAdminDashboard();
  adminDashboardModal.classList.remove('hidden');
}

function closeAdminDashboard() {
  adminDashboardModal.classList.add('hidden');
}

function handleAdminLogin(event) {
  event.preventDefault();
  const username = adminUsername.value.trim().toLowerCase();
  const password = adminPassword.value.trim();

  if (username === 'admin@electrohub.com' && password === 'Admin@123') {
    adminUsername.value = '';
    adminPassword.value = '';
    closeAdminLogin();
    openAdminDashboard();
  } else {
    showToast('Invalid admin credentials. Please try again.');
  }
}

function openPayment() {
  if (state.cart.length === 0) {
    showToast('Your cart is empty. Add products before checkout.');
    return;
  }

  const totalValue = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  paymentTotal.textContent = `Total Amount: ₹${totalValue}`;
  payNowBtn.textContent = `Pay ₹${totalValue}`;
  setPaymentMethod('upi');
  updatePaymentQRCode();
  paymentModal.classList.remove('hidden');
}

function recordPayment(amount, method, items) {
  const record = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    amount,
    method,
    buyer: {
      name: buyerName.value.trim(),
      email: buyerEmail.value.trim(),
      phone: buyerPhone.value.trim(),
    },
    items: items.map(item => ({ id: item.id, name: item.name, quantity: item.quantity, price: item.price })),
    totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
  };

  paymentHistory.unshift(record);
  if (paymentHistory.length > 20) {
    paymentHistory = paymentHistory.slice(0, 20);
  }
  localStorage.setItem('electrohub-payment-history', JSON.stringify(paymentHistory));
}

function loadPaymentHistory() {
  const saved = localStorage.getItem('electrohub-payment-history');
  if (!saved) return;
  try {
    paymentHistory = JSON.parse(saved);
  } catch (error) {
    paymentHistory = [];
  }
}

function updateAdminDashboard() {
  const totalProducts = products.length;
  const categories = new Set(products.map(product => product.category)).size;
  const cartItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const revenue = paymentHistory.reduce((sum, record) => sum + record.amount, 0);

  const historyRows = paymentHistory.length > 0
    ? paymentHistory.map(record => {
        const date = new Date(record.timestamp).toLocaleString();
        return `
          <tr>
            <td>${date}</td>
            <td>₹${record.amount}</td>
            <td>${record.method}</td>
            <td>${record.totalItems}</td>
            <td>${record.buyer.name}</td>
          </tr>
        `;
      }).join('')
    : `<tr><td colspan="5" style="text-align:center; padding: 14px; color: #64748b;">No payments recorded yet.</td></tr>`;

  adminDashboardContent.innerHTML = `
    <div class="dashboard-summary">
      <div class="dashboard-card"><h3>Products</h3><p>${totalProducts}</p></div>
      <div class="dashboard-card"><h3>Categories</h3><p>${categories}</p></div>
      <div class="dashboard-card"><h3>Cart Items</h3><p>${cartItems}</p></div>
      <div class="dashboard-card"><h3>Total Revenue</h3><p>₹${revenue}</p></div>
    </div>
    <div class="dashboard-payments">
      <h3>Recent Payments</h3>
      <table class="payments-table">
        <thead>
          <tr><th>Date</th><th>Amount</th><th>Method</th><th>Items</th><th>Buyer</th></tr>
        </thead>
        <tbody>
          ${historyRows}
        </tbody>
      </table>
    </div>
  `;
}

function downloadPaymentHistoryPDF() {
  if (paymentHistory.length === 0) {
    showToast('No payment history available to download.');
    return;
  }

  if (!window.jspdf || !window.jspdf.jsPDF) {
    showToast('PDF library not loaded. Please refresh the page.');
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const title = 'ElectroHub Payment History';

  const formatAmount = amount => `Rs. ${amount}`;
  const rows = paymentHistory.map(record => [
    new Date(record.timestamp).toLocaleString(),
    formatAmount(record.amount),
    record.method,
    record.totalItems,
    record.buyer.name
  ]);

  doc.setFontSize(18);
  doc.text(title, 40, 50);
  doc.setFontSize(11);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 40, 70);

  const startY = 100;
  const colWidths = [120, 90, 80, 70, 130];
  const headers = ['Date', 'Amount (Rs.)', 'Method', 'Items', 'Buyer'];

  let y = startY;
  doc.setFontSize(12);
  headers.forEach((header, index) => {
    doc.text(header, 40 + colWidths.slice(0, index).reduce((a, w) => a + w, 0), y);
  });
  y += 20;

  doc.setFontSize(10);
  rows.forEach(row => {
    if (y > 740) {
      doc.addPage();
      y = 40;
    }
    row.forEach((cell, index) => {
      doc.text(String(cell), 40 + colWidths.slice(0, index).reduce((a, w) => a + w, 0), y);
    });
    y += 20;
  });

  doc.save('ElectroHub-Payment-History.pdf');
}

function setPaymentMethod(method) {
  paymentTabs.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.method === method);
  });
  if (method === 'card') {
    cardForm.classList.remove('hidden');
    upiPanel.classList.add('hidden');
  } else {
    cardForm.classList.add('hidden');
    upiPanel.classList.remove('hidden');
    updatePaymentQRCode();
  }
}

function updatePaymentQRCode() {
  if (upiPanel.classList.contains('hidden')) return;

  const method = paymentMethod.value;
  const totalValue = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const labelMap = {
    gpay: 'Google Pay',
    paytm: 'Paytm',
    phonepe: 'PhonePe'
  };
  const upiId = 'dhivadhivakar29k@oksbi';
  const upiName = 'Dhivakar Dhiva';
  const upiData = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(upiName)}&am=${totalValue}&cu=INR&tn=ElectroHub+Order`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=${encodeURIComponent(upiData)}`;

  paymentQRCodeText.textContent = `Scan this QR code with ${labelMap[method]} to pay ₹${totalValue}`;
  paymentQRCodeImg.src = qrUrl;
  paymentQRCodeImg.alt = `${labelMap[method]} payment QR code`;
  paymentQRCodeImg.classList.remove('hidden');
}

function validatePaymentDetails() {
  const name = buyerName.value.trim();
  const email = buyerEmail.value.trim();
  const phone = buyerPhone.value.trim();

  if (!name || !email || !phone) {
    showToast('Please enter your name, email, and phone to continue.');
    return false;
  }

  const method = paymentTabs[0].classList.contains('active') ? 'upi' : 'card';
  if (method === 'card') {
    const card = cardNumber.value.replace(/\s+/g, '');
    const validCard = /^\d{16}$/.test(card);
    const validExpiry = /^(0[1-9]|1[0-2])\/(\d{2})$/.test(cardExpiry.value.trim());
    const validCvc = /^\d{3,4}$/.test(cardCvc.value.trim());
    const validName = cardName.value.trim().length >= 3;
    if (!validCard || !validExpiry || !validCvc || !validName) {
      showToast('Please enter valid card details or choose UPI.');
      return false;
    }
  }

  return true;
}

function completePayment() {
  if (!validatePaymentDetails()) {
    return;
  }

  const name = buyerName.value.trim();
  const totalValue = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const method = paymentTabs[0].classList.contains('active') ? 'UPI' : 'Card';

  recordPayment(totalValue, method, state.cart);

  state.cart = [];
  saveCart();
  updateCartCount();
  renderCartItems();
  closePayment();
  closeCart();
  showToast(`Thank you ${name}! Your ₹${totalValue} payment via ${method} is confirmed.`);
}

function renderCartItems() {
  if (state.cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-state">Your cart is empty. Add a product to continue.</p>';
    cartTotal.textContent = '₹0';
    return;
  }

  cartItemsContainer.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">₹${item.price} x ${item.quantity}</p>
      </div>
      <div class="cart-item-quantity">
        <button class="qty-btn" data-change="-1" data-id="${item.id}">-</button>
        <span>${item.quantity}</span>
        <button class="qty-btn" data-change="1" data-id="${item.id}">+</button>
      </div>
      <button class="cart-item-remove" data-remove="${item.id}">Remove</button>
    </div>
  `).join('');

  cartItemsContainer.querySelectorAll('.qty-btn').forEach(button => {
    button.addEventListener('click', handleQuantityChange);
  });

  cartItemsContainer.querySelectorAll('.cart-item-remove').forEach(button => {
    button.addEventListener('click', () => removeFromCart(Number(button.dataset.remove)));
  });

  const total = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = `₹${total}`;
}

function handleQuantityChange(event) {
  const productId = Number(event.currentTarget.dataset.id);
  const change = Number(event.currentTarget.dataset.change);
  const item = state.cart.find(product => product.id === productId);

  if (!item) return;
  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
    renderCartItems();
    updateCartCount();
  }
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  saveCart();
  renderCartItems();
  updateCartCount();
  showToast('Product removed from cart.');
}

function completeCheckout() {
  if (state.cart.length === 0) {
    showToast('Your cart is empty.');
    return;
  }

  state.cart = [];
  saveCart();
  updateCartCount();
  renderCartItems();
  closeCart();
  showToast('Checkout complete! Thank you for your purchase.');
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
}

function loadCart() {
  const savedCart = localStorage.getItem(STORAGE_KEY);
  if (!savedCart) return;
  try {
    state.cart = JSON.parse(savedCart);
  } catch (error) {
    state.cart = [];
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  toast.classList.remove('hidden');

  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => {
    toast.classList.remove('visible');
    toast.classList.add('hidden');
  }, 2600);
}

init();

/*
  Bonus suggestions:
  - Convert this project to React by moving products and cart state into components, using useState and useEffect for localStorage persistence.
  - Add backend integration with Node.js + MongoDB by creating REST endpoints for products and orders, then fetch data from the frontend instead of using a hardcoded list.
*/
