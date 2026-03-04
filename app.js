console.log("Shopsmart ready");

// const firstButton = document.querySelector(".add-to-cart");

// firstButton.addEventListener("click", () => {
//   // console.log("Added")
//   const card = firstButton.parentElement;
//   const productName = card.querySelector(".product-name").innerText;

//   console.log(productName);
// });

// A: Support all add to cart buttons
const productList = document.querySelector("#productList");
const cartList = document.querySelector("#cartItems");
const products = document.querySelectorAll(".product-card");
const searchInput = document.querySelector("#searchInput");

// B: Use Event delegation

productList.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-to-cart")) {
    e.stopPropagation();
    const card = e.target.closest(".product-card");
    const productName = card.querySelector(".product-name").innerText;

    const li = document.createElement("li");
    li.innerText = productName;

    cartList.append(li);
  }
});

// C Add Live Product Search

searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();

  products.forEach((product) => {
    const name = product.querySelector(".product-name").innerText.toLowerCase();

    product.style.display = name.includes(term) ? "block" : "none";
  });
});

// D Remove Cart Item on click
cartList.addEventListener("click", (e) => {
  if (e.target.nodeName === "LI") {
    e.target.remove();
  }
});

// Prevent Event bubbling bug
