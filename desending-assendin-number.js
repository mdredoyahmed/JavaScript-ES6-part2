const previewDiscountCart = (cart) =>{
    console.log("Previewing discount cart:", cart);
    let updatedcart = cart.map(name =>{
        return { name : name.item ,
            price : name.price - (name.price * 0.1),
            quantity : name.quantity
         }
    })
    console.log("Updated cart with discount:", updatedcart);
}

let cart = [
    { item: "Apple", price: 1.2, quantity: 3 },
    { item: "Banana", price: 0.5, quantity: 5 },
    { item: "Cherry", price: 2.0, quantity: 2 }
];

console.log(previewDiscountCart(cart));