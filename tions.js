//callback function
//y  is called some time
function x(){

}
x(function y(){

})


//settimeout has callback function
//set time callback is stored in a seperate space
//call back functions givees power of aynchrinity
setTimeout(function (){
    console.log("timer")
},4000);
function x(y){
    console.log("x");
    y();
}
x(function y(){
    console.log("y");
});