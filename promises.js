// const cart=["kurtas","kurtas","pant"];
// createOrder(cart);
// proceedToPayment(orderId)

// const promise=createOrder(cart);
// //{data:orderDetails}
// promise.then(function (orderId){
//     proceedToPayment(orderId);
// })

// const github="https://api.github.com/users/thejasree25"
// const user=fetch(github);
// console.log(user);
// user.then(function (data){
//     console.log(data);
// })






const cart=["shoes","pants","kurtas"];
api.createOrder(cart,function(){
    api.proceedToPayment(function (){
        api.showOrderSummary(function (){
            api.updateWallet()
        })
    })
})

/*
createOrder(cart).then(function (orderId){
    return proceedToPayment(orderId);
})
.then(function (paymentInfo){
   return showOrderSummary(paymentInfo);
})
.then(function (paymentInfo){
   return updateWallet(paymentInfo);
})*/


/*createOrder(cart).then(orderId=> proceedToPayment(orderId))
.then(paymentInfo=> showOrderSummary(paymentInfo))