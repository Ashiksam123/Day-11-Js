let products = [
    { name: "Laptop", price: 1200 },
    { name: "Smartphone", price: 800 },
    { name: "Tablet", price: 500 },
    { name: "Headphones", price: 150 },
    { name: "Smartwatch", price: 250 },
    { name: "Camera", price: 600 },
    { name: "Keyboard", price: 100 },
    { name: "Mouse", price: 50 }
];

function displayProducts() {
    let productList = document.getElementById("productList");
    productList.innerHTML = "";
    products.forEach(product => {
        let li = document.createElement("li");
        li.innerHTML = `${product.name} - $${product.price} <button 
onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>`;
        productList.appendChild(li);
    });
}

function filterProducts() {
    let query = document.getElementById("search").value.toLowerCase();
    let filtered = products.filter(product =>
        product.name.toLowerCase().includes(query));
    let productList = document.getElementById("productList");
    productList.innerHTML = "";
    filtered.forEach(product => {
        let li = document.createElement("li");
        li.innerHTML = `${product.name} - $${product.price} <button 
onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>`;
        productList.appendChild(li);
    });
}

function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartList = document.getElementById("cartList");
    cartList.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        let li = document.createElement("li");
        li.innerHTML = `${item.name} - $${item.price} <button 
onclick="removeFromCart(${index})">❌</button>`;
        cartList.appendChild(li);
    });
    document.getElementById("cartTotal").innerText = total.toFixed(2);
}

function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

function clearCart() {
    localStorage.removeItem("cart");
    loadCart();
}
displayProducts();
loadCart();

// smp-2

const form = document.getElementById('expense-form');
const nameInput = document.getElementById('expense-name');
const amountInput = document.getElementById('expense-amount');
const expenseList = document.getElementById('expense-list');
const totalDisplay = document.getElementById('total');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function updateLocalStorage() {
  localStorage.setItem('expenses', JSON.stringify(expenses));
}

function renderExpenses() {
  expenseList.innerHTML = '';
  let total = 0;

  expenses.forEach((expense, index) => {
    total += expense.amount;

    const li = document.createElement('li');
    li.innerHTML = `
      ${expense.name} - ₹${expense.amount}
      <button onclick="removeExpense(${index})">Remove</button>
    `;
    expenseList.appendChild(li);
  });

  totalDisplay.textContent = total;
}

function removeExpense(index) {
  expenses.splice(index, 1);
  updateLocalStorage();
  renderExpenses();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);

  if (name && amount > 0) {
    expenses.push({ name, amount });
    updateLocalStorage();
    renderExpenses();
    form.reset();
  }
});

renderExpenses();


// mp-1
let startTime = sessionStorage.getItem('startTime');
let elapsedTime = parseInt(sessionStorage.getItem('elapsedTime')) || 0;
let timerInterval = null;

const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

function updateDisplay() {
  const totalSeconds = Math.floor(elapsedTime / 1000);
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  display.textContent = `${hours}:${minutes}:${seconds}`;
}

function startTimer() {
  if (!startTime) {
    startTime = Date.now() - elapsedTime;
    sessionStorage.setItem('startTime', startTime);
  }

  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    sessionStorage.setItem('elapsedTime', elapsedTime);
    updateDisplay();
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  sessionStorage.removeItem('startTime');
}

function resetTimer() {
  stopTimer();
  elapsedTime = 0;
  sessionStorage.setItem('elapsedTime', elapsedTime);
  updateDisplay();
}

startBtn.addEventListener('click', () => {
  if (!timerInterval) startTimer();
});

stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

if (startTime) {
  startTimer();
} else {
  updateDisplay();
}

// mp-2

const forms = document.getElementById('note-form');
const titleInput = document.getElementById('note-title');
const contentInput = document.getElementById('note-content');
const notesContainer = document.getElementById('notes-container');

let notes = JSON.parse(localStorage.getItem('notes')) || [];

function saveNotes() {
  localStorage.setItem('notes', JSON.stringify(notes));
}

function renderNotes() {
  notesContainer.innerHTML = '';
  notes.forEach((note, index) => {
    const noteDiv = document.createElement('div');
    noteDiv.className = 'note';
    noteDiv.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.content}</p>
      <button onclick="deleteNote(${index})">Delete</button>
    `;
    notesContainer.appendChild(noteDiv);
  });
}

function deleteNote(index) {
  notes.splice(index, 1);
  saveNotes();
  renderNotes();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (title && content) {
    notes.push({ title, content });
    saveNotes();
    renderNotes();
    form.reset();
  }
});

renderNotes();

