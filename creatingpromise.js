const cart=["kurti","pants","pant","patela"];
/*const promise=createOrder(cart);
promise.then(function(orderId){
    console.log(orderId);
})
.catch(function(err){
    console.log(err.message);
});*/



createOrder(cart)
.then(function(orderId){
    console.log(orderId);
    return orderId;
})
//create catch for the each and individuals
.catch(function (err){
    console.log(err.message);
})
.then(function(orderId){
    return proceedToPayment(orderId);
}).then(function(paymentInfo){
    console.log(paymentInfo);
})
// .catch(function (err){
//     console.log(err.message);
// })
//then after catch call any time does not matter anything happens
.then(function(orderId){
    console.log("no matter it will call")
})



//producer
function createOrder(cart){
    const pr=new Promise(function(resolve,reject){
        if(!validateCart(cart)){
            const err=new Error("cart is not valid");
            reject(err);
        }
        const orderId="12345";
        if(orderId){
            setTimeout(function(){
                resolve(orderId);
            },5000);
        }
    })
    return pr;
}
function validateCart(cart){
    return true;
}
function proceedToPayment(orderId){
    return new Promise(function(resolve,reject){
        resolve("payment successful");
    })
}