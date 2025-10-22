// a();
// b();
//function statement
function a(){
    console.log("a called");
}
//function expression
// var b=function(){
//     console.log("b called");
// }
// a();
// b();
//anonymous function
// function(){

// }

//named  function expression
// var b=function xyz(){
//     console.log("xyz called");
//     console.log(xyz);,
// }
// a();
// b();
// xyz();


//first class functions
// function a(){
//     console.log("a called");
// }
// var b=function(param1){
//     //anonymous function
//     console.log(param1);

// }
// b(function(){

// })
// var b=function(param1){
//     //anonymous function
//     console.log(param1);

// }
// function xyz(){

// }
// b(xyz);
//callback to settime out
//executes after some time
// setTimeout(function(){
//   console.log("timer");
// },5000);
// function x(y){
//    console.log("x");
//    y();
// }

// x(function y(){
//  console.log("y");
// })


var x=1;
a();
b();
console.log(x);
function a(){
  var x=10;
  console.log(x);

}
function b(){
  var x=100;
  console.log(x);
}