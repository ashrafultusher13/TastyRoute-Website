const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const closeBtn = document.querySelector(".close-btn");
cartIcon.addEventListener("click", () =>
  cartTab.classList.add("cart-tab-active")
);
closeBtn.addEventListener("click", () =>
  cartTab.classList.remove("cart-tab-active")
);


let cart = [];

function addToCart(name, price) {
  const item = cart.find((i) => i.name === name);

  if (item) {
    item.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  updateCart();
}

function updateCart() {
  const cartList = document.getElementById("cart-items");
  const totalPrice = document.getElementById("total-price");

  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    const li = document.createElement("li");
    li.classList.add("cart-row");

    li.innerHTML = `
      <h5>${item.name} ($${item.price})</h5>
      <div>
        <button onclick="decreaseQty(${index})"><h5>-</h5></button>
        <span><h5>${item.qty}<h5></span>
        <button onclick="increaseQty(${index})"><h5>+</h5></button>
        <button onclick="removeItem(${index})" style="color:red"><h5>X</h5></button>
      </div>
    `;

    cartList.appendChild(li);
  });

  totalPrice.textContent = total;
}

function increaseQty(index) {
  cart[index].qty++;
  updateCart();
}

function decreaseQty(index) {
  if (cart[index].qty > 1) {
    cart[index].qty--;
  } else {
    cart.splice(index, 1);
  }
  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

// function placeOrder() {
//   if (cart.length === 0) {
//     document.getElementById("order-msg").textContent = "Cart is empty!";
//     return;
//   }

//   document.getElementById("order-msg").textContent =
//     "Order placed successfully!";

//   cart = [];
//   updateCart();
// }
