 let findUserById = (users , id) =>{
    let correctUser = users.find(user => user.id === id);
    return correctUser;
 } 

 let users = [
    {id : 1 , name : "John" , age : 25},
    {id : 2 , name : "Jane" , age : 30}]

    console.log(findUserById(users , 2));