// function x(){
//     var i=1;
//     //function forms closure and  remembers reference to i
//     setTimeout(function(){
//        console.log(i);
//     },3000)
//     //settimeout takes out call back function and store in some place and attatches the timer to it
//     //when time expires it calls the function and put code in call stack
//     //first javascript  print and then wait for 300ms and then print i
//     console.log("namaste javascript");
// }
// x();



// it will update i  after 3sec
function x(){
    var i=1;
    setTimeout(function(){
        console.log(i);
    },3000);
    //first print  below one then eait for 3 sec and run funciton and print the value i
    //js not wait for set time out
    console.log("namaste")
}
x();




   
//question print 1 in 1 sec and 2 in 2 sec 3 in 3 sec etc
// function x(){
//    var i=1;
//    //js not wait for anything and js run loop again and again  settime timeout store all 5 functions and js mov es it does not want for timer to expire
// //    for(var i=1;i<=5;i++){
// //let has block scope i is new variable evey time
// //copy of i in settimeout is new 
//     for(let i=1;i<=5;i++){
//     setTimeout(function(){
//         console.log(i);
//        },i*1000);
//    }
//    console.log("Namaste  Javascript")
// }
// x();





//print the value of i after 1 sec,2 sec,3 secbecause js does not wait for any thing like set time out also 
//it will execute another iterrations till i becomes 6
//this does not works 
// function x(){
//     for(var i=1;i<=5;i++){
//         //remembers referancce to i
//         setTimeout(function (){
//             console.log(i);
//         },i*1000);
//     }
//     console.log("namaste js");
// }
// x();


//we can acheibve thriugh the let 
//each time  i value changes function of set time out forms the  closure with the new variable i
//copy of i in each iteration is new
function x(){
    for(var i=1;i<=5;i++){
        //remembers referancce to i
        setTimeout(function (){
            console.log(i);
        },i*1000);
    }
    console.log("namaste js");
}
x(); 

//without let
function x(){
    var i=1;
     for(let i=1;i<=5;i++){
        function close(x){
            setTimeout(function(){
                console.log(x);
               },x*1000);
        }
        close(i);
    }
    console.log("Namaste  Javascript")
 }
 x();