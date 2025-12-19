// part 8-2 remove button action and feed back item removed from the cart  2:31:41  and 2:42:21
// using filter const  cart = []; changed to 	let cart = [];   
// to change  let cart = []; avoid we use splice
// all the code we change because of let cart = []; to const cart = [];
// part 9 add total to cart

// part 10 part10   write actions sort cart by price and clear chart  2:50:51 end 2:59:46
                  // and write feed abck to remove iteam

// part 11 sort by price buttton action  3:17  ascending order of price
 


"use strict";

const productsContainer = document.getElementById("productsContainer");
const cartContainer = document.getElementById("cartContainer");
const feedback = document.getElementById("feedback");
const clearCartBtn = document.getElementById("ClearCart");
const sortbypriceBtn = document.getElementById("sortbyprice");


const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 20000 },
  { id: 3, name: "Tablet", price: 5000 },
  { id: 4, name: "Smartwatch", price: 1000 },
  { id: 5, name: "Headphones", price: 500 },
];

const cart = [];

// Display products
products.forEach(function (product) {
  const divElement = document.createElement("div");
  divElement.className = "product-row";
  divElement.innerHTML = `
    <p>${product.name} - Rs. ${product.price}</p>
    <button onclick="addToCart(${product.id})">Add to cart</button>
  `;
  productsContainer.appendChild(divElement);
});

// Add to cart function
function addToCart(pid) {
  const isProductAvailable = cart.some(function (product) {
    return product.id === pid;
  });

  if (isProductAvailable) {
    updateFeedbackMessage(`Item already added to the cart`, "error");
    feedback.style.visibility = "visible";
    return;
  }

  const productoAdd = products.find(function (product) {
    return product.id === pid;
  });
   // part 8-3
  cart.push(productoAdd);
  console.log(cart);
  rendercartdetails();





/* this is removed part on  part 8-3
  const { id, name, price } = productoAdd;
  const cartItemRow = document.createElement("div");
  cartItemRow.className = "product-row";
    						//part 8-1 removeToCart
  cartItemRow.innerHTML = `
    <p>${name} - Rs. ${price}</p>    
    <button onclick = "removeToCart(${id})">Remove</button>
  `;  
  cartContainer.appendChild(cartItemRow); */ 
  
  const { name } = productoAdd;
  updateFeedbackMessage(`${name} is added to cart`, "success");
  feedback.style.visibility = "visible";
}



 // part 8-4
    function rendercartdetails(){
                 // clear old cart DOM first
                      cartContainer.innerHTML = "";

  
cart.forEach(function (product){
  const { id, name, price } = product;
  const cartItemRow = document.createElement("div");
  cartItemRow.className = "product-row";
    						//part 8-1 removeToCart 
  cartItemRow.innerHTML = `
    <p>${name} - Rs. ${price}</p>    
    <button onclick = "removeToCart(${id})">Remove</button>
  `;  
  cartContainer.appendChild(cartItemRow);
  });

  // part 9 total  below for is working but we go next level using resuce so we commented for
/*
  let totalPrice = 0;
  for (let i = 0; i < cart.length; i++) {
    totalPrice = totalPrice + cart[i].price;
  }
  totalprice.textContent = `Rs. ${totalPrice}`;  // Fixed: Use global reference */ 

    // part 9 using reduced

 const totalPrice = cart.reduce(function (acc, curProduct) {
return acc + curProduct.price;
}, 0);
totalprice.textContent = `Rs. ${totalPrice}`; 
}



// Feedback message function
let timerId;
function updateFeedbackMessage(msg, type) {
  feedback.style.display = "block";
  clearTimeout(timerId);

  if (type === "success") {
    feedback.style.backgroundColor = "yellow";
  }

  if (type === "error") {
    feedback.style.backgroundColor = "blue";
  }

  feedback.textContent = msg;

  timerId = setTimeout(function () {
    feedback.style.display = "none";
  }, 3000);
}

// part 8-2 using filter
// part 8-2-1 here we remove filter use splice

function removeToCart(id){
 console.log(id);
const product = cart.find((product)=> product.id === id);   // this line for name find to message
const productIndex = cart.findIndex(function(product) {
  return product.id === id;
});
cart.splice(productIndex,1);
rendercartdetails();
// below is feedback message block

updateFeedbackMessage(`${product.name}  removed from the cart`, "success");  //2:58
}



// clear cart

clearCartBtn.addEventListener("click", () => {
  cart.length = 0;                          			// Clears the cart array (safe with const)
                          
  rendercartdetails();                      			// Redraws the UI from empty cart
  updateFeedbackMessage("Cart is cleared", "success"); 		// Shows feedback message
});

//part 11 sorting price ascending order

sortbypriceBtn.addEventListener("click", () => {
  cart.sort(function(item1, item2){
   return item1.price - item2.price;

});
rendercartdetails();
});























