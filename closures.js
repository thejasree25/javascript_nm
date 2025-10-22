// function x(){
//     var a=7;
//     function y(){
//         console.log(a);
//     }
//     y();
// }
// x();


// function x(){
//     var a=function y(){
//         console.log(a);
//     }
//     y();
//     return y;
    
// }
// x();
// x(function y(){
//     console.log(a);
// })


 //returning a function from the another function
 //closures example
//  function x(){
//     var a=7;
//     function y(){
//         console.log(a);
//     }
//     return y;
    
// }
// var z=x();
// console.log(z);
// z();

//another way
// function x(){
//     var a=7;
//     return function y(){
//         console.log(a);
//     }
// }
// var z=x();
// console.log(z);
// z();


//examles
// function x(){
//     var a=7;
//      function y(){
//         console.log(a);//reference to variable
//     }
//     a=100;
//     return y;
// }
// var z=x();
// console.log(z);
// z();
//it forms the closure along with variable a,and variable a parent and parents parent b
function z(){
      var b=900;
      function x(){
        var a=7;
         function y(){
            console.log(a,b);//reference to variable
        }
        y();
    }
    x();
}
z();