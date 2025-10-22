console.log("js");
setTimeout(function (){
    console.log("javasript");
},5000);
console.log("season 2");

//call back hell
// const cart=["shoes","pants","kurtas"];
// api.createOrder(cart,function(){
//     api.proceedToPayment(function (){
//         api.showOrderSummary(function (){
//             api.updateWallet()
//         })
//     })
// })





const cart=["shoes","pants","kurtas"];
api.createOrder(cart,function(){
    api.proceedToPayment()
})
