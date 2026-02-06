let totalAmount = 0;

function addToCart(item, price) {
    let cart = document.getElementById("cart");
    let li = document.createElement("li");
    li.textContent = item + " - ₹" + price;
    cart.appendChild(li);

    totalAmount += price;
    document.getElementById("total").textContent = "Total: ₹" + totalAmount;
}
