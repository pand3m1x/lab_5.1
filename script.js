// [] Add items to their cart dynamically.
// [] View the items they have added, along with their prices and quantities.
// [] Update the quantity of items in the cart, reflecting real-time price changes. ((OOOOOHHHH, this is what the review question meant...))
// [] Remove items from the cart.

const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');
const productQuanityInput = document.getElementById('product-quanity')

let totalPrice = 0;
let cartItems = []; //This is my array and I want stuff to go in here

// Add Button

addProductButton.addEventListener('click', function(){

  const product = productNameInput.value;
  if (product === ''){
    alert('Please enter a product.')
    return;
  }

  const price = productPriceInput.value;
  if (price === ''){ // how to isNaN? isNaN (undefined)
    alert ('Please enter a price.')
    return;
  }

  const quanity = productQuanityInput.value;

  console.log(productNameInput.value + ', ' + productPriceInput.value + ', ' + productQuanityInput.value);
  cartItems.push(product, price, quanity); //add product to cart
    // productNameInput.value = '' ;
    // productPriceInput.value = '' ;
    // productQuanityInput.value = '' ;
    renderCart(); //carefull where I put this or it makes loops happen =_=
    
})
 
function renderCart(){
  cart.innerHTML = ""; // Clear existing list

  for (let i = 0; i < cartItems.length; i++) {
    let cartItem = document.createElement("li"); //single variable for one item

    cartItem.innerText = cartItems[i];
    cart.appendChild(cartItem);

    let deleteButton = document.createElement("button"); //creating? delete button
    deleteButton.innerText = "remove";
    cartItem.appendChild(deleteButton);
    deleteButton.classList.add("button");
    deleteButton.setAttribute("data-item-index", i);
    deleteButton.addEventListener("click", function(){
      let index = this.getAttribute("data-item-index");

      cart.splice(index,i);
    })
  }
}


//                    ෴⚘⎧ᴿᴵᴾ⎫⚘෴CODE GRAVEYARD ִֶָ෴⚘⎧ᴿᴵᴾ⎫⚘෴

//     // listItem.innerText = cart[i];

//     // cart.appendChild(listItem);

//     // let deleteBtn = document.createElement("button");

//     // deleteBtn.innerText = "remove";

//     // listItem.appendChild(deleteBtn);

//     // deleteBtn.classList.add("button");

//     // deleteBtn.setAttribute("data-item-index", i);

//     // deleteBtn.addEventListener("click", function () {
//     //   let index = this.getAttribute("data-item-index");

//     //   cart.splice(index, 1);

//
//     });
//   }
// }

// // Function to update the total price
// function updateTotalPrice(amount) {
//   totalPrice += amount;
//   totalPriceSpan.textContent = totalPrice.toFixed(2);
// }
 
// // Function to remove an item
// function removeItem(event) {
//   const item = event.target.closest('li');
//   const price = parseFloat(item.dataset.price);
//   updateTotalPrice(-price);
//   item.remove();
// }