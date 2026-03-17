
$(document).ready(function () {
  $('.select2').select2({
    theme: 'bootstrap-5',
  });
});

let cart = []
let total = 0



function addToCart(name, price) {

  let existingItem = cart.find(item => item.name === name)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({ name, price, quantity: 1 })
  }

  updateCart()
}

function removeFromCart(index){

total -= cart[index].price

cart.splice(index,1)

updateCart()

}

function updateCart() {

  let cartList = document.getElementById("cartList")
  cartList.innerHTML = ""

  total = 0

  cart.forEach((item, index) => {

    let li = document.createElement("li")

    li.className = "list-group-item d-flex justify-content-between align-items-center"

    let itemTotal = item.price * item.quantity
    total += itemTotal

    li.innerHTML = `
      ${item.name} x ${item.quantity} - ₹${itemTotal}
      <div>
        <button class="btn btn-sm btn-secondary" onclick="increaseQty(${index})">+</button>
        <button class="btn btn-sm btn-secondary" onclick="decreaseQty(${index})">-</button>
        <button class="btn btn-sm btn-dark" onclick="removeFromCart(${index})">Remove</button>
      </div>
    `

    cartList.appendChild(li)
  })

  document.getElementById("total").innerText = total
}

function increaseQty(index) {
  cart[index].quantity += 1
  updateCart()
}

function decreaseQty(index) {
  cart[index].quantity -= 1

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1)
  }

  updateCart()
}

function filterProducts(category){

let products = document.querySelectorAll(".product")

products.forEach(p=>{

if(category==="all" || p.classList.contains(category)){

p.style.display="block"

}

else{

p.style.display="none"

}

})

}

function searchProducts(keyword){

let products = document.querySelectorAll(".product")

keyword = keyword.toLowerCase()

products.forEach(p => {

let name = p.querySelector(".product-name").innerText.toLowerCase()

if(name.includes(keyword)){
    p.style.display = ""
}else{
    p.style.display = "none"
}

})

}

