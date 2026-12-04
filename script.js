// ===== CART ARRAY =====
// Each item looks like: { name: "Blue Denim Jeans", price: 1499, img: "images/jeans.jpg", qty: 1 }
let cart = [];

// ===== GET ELEMENTS FROM THE PAGE (DOM) =====
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const toast = document.getElementById("toast");

// ===== ADD TO CART =====
const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // find the <figure> this button belongs to
    const card = button.closest("figure");
    const name = card.dataset.name;
    const price = Number(card.dataset.price);
    const img = card.querySelector("img").getAttribute("src");

    // is this item already in the cart array?
    const existing = cart.find(function (item) {
      return item.name === name;
    });

    if (existing) {
      existing.qty++;                                         // yes → add one more
    } else {
      cart.push({ name: name, price: price, img: img, qty: 1 }); // no → add new item
    }

    showCart();
    showToast(name + " added to cart 🛍️");
  });
});

// ===== SHOW CART ON PAGE (DOM MANIPULATION) =====
function showCart() {
  cartItems.innerHTML = "";   // clear the old list

  if (cart.length === 0) {
    cartItems.innerHTML = '<li class="empty">Your cart is empty</li>';
  }

  let total = 0;
  let count = 0;

  cart.forEach(function (item, index) {
    total += item.price * item.qty;
    count += item.qty;

    // create <li> for this item
    const li = document.createElement("li");

    // small picture of the item
    const thumb = document.createElement("img");
    thumb.src = item.img;
    thumb.alt = item.name;
    thumb.className = "cart-thumb";

    // name, quantity and price
    const info = document.createElement("div");
    info.className = "cart-info";
    info.innerHTML =
      "<strong>" + item.name + "</strong>" +
      "<span>₹" + item.price + " × " + item.qty + " = ₹" + (item.price * item.qty) + "</span>";

    // remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "×";
    removeBtn.className = "remove-btn";
    removeBtn.title = "Remove";
    removeBtn.addEventListener("click", function () {
      removeItem(index);
    });

    li.appendChild(thumb);
    li.appendChild(info);
    li.appendChild(removeBtn);
    cartItems.appendChild(li);
  });

  // REAL-TIME TOTAL
  cartTotal.textContent = "₹" + total;
  cartCount.textContent = count;
}

// ===== REMOVE ONE ITEM =====
function removeItem(index) {
  const name = cart[index].name;
  if (cart[index].qty > 1) {
    cart[index].qty--;
  } else {
    cart.splice(index, 1);   // remove it from the array
  }
  showCart();
  showToast(name + " removed");
}

// ===== CLEAR CART =====
document.getElementById("clear-btn").addEventListener("click", function () {
  cart = [];
  showCart();
  showToast("Cart cleared 🧹");
});

// ===== CHECKOUT =====
document.getElementById("checkout-btn").addEventListener("click", function () {
  if (cart.length === 0) {
    showToast("Your cart is empty! 😅");
    return;
  }
  alert("Thank you for shopping at StyleRack! 💜\nTotal amount: " + cartTotal.textContent);
  cart = [];
  showCart();
});

// ===== FILTER BY CATEGORY =====
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    // highlight the clicked button
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    cards.forEach(function (card) {
      if (filter === "all" || card.dataset.category === filter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// ===== SMALL POPUP MESSAGE =====
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 2000);
}