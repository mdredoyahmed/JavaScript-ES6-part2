let getExpensiveItemsTotal = (carts , minprice = 70) =>{
 
    let expensiveItems = carts.filter(cart => cart.price >= minprice);
    
    let modifryProduct = expensiveItems.map(cart => {
        let totalPrice = cart.price * cart.quantity;
        return {name : cart.name , totalPrice : totalPrice}
    })

    return modifryProduct;
}
        let cart = [
    {name : "item1" , price : 50 , quantity : 2},
    {name : "item2" , price : 150 , quantity : 1},
    {name : "item3" , price : 200 , quantity : 3},
    {name : "item4" , price : 80 , quantity : 2}
]   ;

console.log(getExpensiveItemsTotal(cart , 100));