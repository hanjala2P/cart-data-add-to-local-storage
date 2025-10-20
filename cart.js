const handleAddProduct =()=>{
    const productElement =document.getElementById('product');
    const quantityElement =document.getElementById('quantity');
    const product =productElement.value;
    const quantity =parseInt(quantityElement.value);
    // console.log(product, quantity);
    displayProducts(product, quantity);
    addProductToCart (product, quantity);
    productElement.value ='';
    quantityElement.value ='';

}
const getCart=()=>{
    let cart= {};
    const cartJson =localStorage.getItem('cart');
    if(cartJson){
        cart= JSON.parse(cartJson);
    }
    return cart;
}
const addProductToCart=(product,quantity)=>{
    const cart =getCart();
    if(cart[product]){
        cart[product]= cart[product] + quantity
    }
    else{
        cart[product]=quantity;
    }
    console.log(cart);
    const cartJson =JSON.stringify(cart);
    localStorage.setItem('cart', cartJson);
}

 const displayProducts =(product,quantity)=>{
    const li =document.createElement('li');
    li.innerText =`${product}: ${quantity}`;
    // get ul container
    const ul = document.getElementById('productContainer');
    ul.appendChild(li);
 }
//  displayProducts frome local storage
 const displayStoredProducts=()=>{
   const cart = getCart();
   for(const product in cart){
    const quantity = cart[product];
    displayProducts(product, quantity);
    console.log(product)
   }
  
 }
displayStoredProducts();




//  save to local storage
// convert object to json string by using JSON.stringify()
// localStorage.setItem('cart', JSON.stringify(cart));