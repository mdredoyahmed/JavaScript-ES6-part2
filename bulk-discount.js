let  applyDiscount = (prices , discountRate = 0) => {
    let  discountedPrices = prices.map(( ele , index) => {
     console.log( ele , index)
     let discountedRateprice = ele - (ele * discountRate)/100 ;
     return discountedRateprice;
    })
    console.log(discountedPrices);
}
 
let  productPrices = [100 , 200 , 300 , 400 , 500] ;
console.log(applyDiscount(productPrices ,10));