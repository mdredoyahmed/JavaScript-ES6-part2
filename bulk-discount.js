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


let getPassingStudents = (students , passingMarks = 40) => {
    let passingStudentsMarks = students.filter(student =>{
            if(student.marks >= passingMarks){
                return true;
            }else{
                return false;
            }
        }) ;
    console.log(passingStudentsMarks );
}

let students = [
    {name : "John" , marks : 135},
    {name : "Jane" , marks : 45},]

    console.log(getPassingStudents(students , 70));