// console.log("start");
// setTimeout(function cb(){
//     console.log("callback");
// },5000);
// console.log("end");


// //blocking main thread
// let startDate=new Date().getTime();
// let endDate=startDate;
// while(endDate<startDate+10000){
//     endDate=new Date().getTime();
// }
// console.log("while expires");
   


function cb(){
    console.log("cb");
}
cb();
setTimeout(function cb(){
    console.log("this is the example for set time out zero");
},0);
console.log("end");
