a()
b()
//function statement also known as function declaration
function a(){
    console.log(" a is called");
}
//function expression
//the difference between function statement and expression is the hoisting
var b= function(){
    console.log("b called");
}
b();

//anonymous function
function(){

}


//named function expression
var p=function xyz(){
    console.log("a is called");
}



//arguments and parameters
//parameters
var p=function (param1,param2){
    console.log("b called");
}
a1();
b(1,2);//arguments



//functions as the parametrs
// var b=function(param1){
//     console.log(param1);
// }
// b(function(){

// });
// var b=function(param1){
//     console.log(param1);
// }
// function xyz(){

// }
// b(xyz);

//returning a function
var b=function(param1){
  return function(){

  }
}
console.log(b());
document.getlementById("click me").addEventListener("click",function xyz(){
    console.log("button clicked");
});



//how many times button is clicked
// let count=0;
// document.getlementById("click me").addEventListener("click",function xyz(){
//     console.log("button clicked",++count);
// });
//for encapsulating
function attachEventListener(){
    let count=0;
document.getlementById("click me").addEventListener("click",function xyz(){
    console.log("button clicked",++count);
});
}
attachEventListener();