// function outer(){
//     // var a=10;
//     function inner(){
//        console.log(a);
//     }
//     var a=10;
//     return inner;
// }
// // outer()();
// var close=outer();
// close();



//let still forms closure
// function outer(){
//     function inner(){
//        console.log(a);
//     }
//     let a=10;
//     return inner;
// }
// // outer()();
// var close=outer();
// close();


//passing argument
//inner function forms a closure with outer environment
// function outer(b){
//forms closure
//     function inner(){
//        console.log(a,b);
//     }
//     let a=10;
//     return inner;
// }
// // outer()();
// var close=outer("hello");
// close();


//nested
// function outest(){
//     var c=20;
//     function outer(b){
//         function inner(){
//            console.log(a,b,c);
//         }
//         let a=10;
//         return inner;
//     }
//     return outer;
// }
// var close=outest()("hello");
// close();


//confliting name
// function outest(){
//     var c=20;
//     function outer(b){
//         function inner(){
//            console.log(a,b,c);
//         }
//         // let a=10;
//         return inner;
//     }
//     return outer;
// }
// let a=100;
// var close=outest()("hello");
// close();



//encapsulation example using the closure
//counter
// function counter(){
//     var count=0;
//     return function incrementCounter(){
//         count++;
//         console.log(count);
//     }
// }
// // console.log(counter);
// var counter1=counter();
// counter1();
// counter2();
// var counter2=counter();
// counter2();


//incrementer and decrementer
// function Counter(){
//     var count=0;
//     this.incrementCounter= function(){
//         count++;
//         console.log(count);
//     }
//     this.decrementCounter= function(){
//         count--;
//         console.log(count);
//     }
// }
// // console.log(counter);
// var counter1=new Counter();
// counter1.incrementCounter();
// var counter2=new Counter();
// counter2.decrementCounter();

//garbage collector and closures
function a() {
    //z was garbage collected when the function called and  completed its execution
    var x = 0, z = 10;
    return function b() {
        console.log(x);
    }
}

var y = a();
y(); // prints 0
