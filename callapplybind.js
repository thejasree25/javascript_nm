// let name1={
//     firstName:"aki",
//     lastName:"jn",
    
// }
// let printFullName=function(hometown,state){
//     console.log(this.firstName+" "+this.lastName+"from"+hometown+","+state);
// }
// printFullName.call(name1,"wedd","uewh");
// let name2={
//     firstName:"dek",
//     lastName:"jkr",
// }
// //function barrowing
// printFullName.call(name2,"jjwd","ukew");



//only difference between call and apply is the  way we pass the arguments
// let name1={
//     firstName:"aki",
//     lastName:"jn",
    
// }
// let printFullName=function(hometown,state){
//     console.log(this.firstName+" "+this.lastName+"from"+hometown+","+state);
// }
// printFullName.call(name1,"wedd","uewh");
// let name2={
//     firstName:"dek",
//     lastName:"jkr",
// }
// //function barrowing
// printFullName.call;(name2,"jjwd","ukew");
// //second argument as array list
// printFullName.apply(name2,["jjwd","ukew"]);




let name1={
    firstName:"aki",
    lastName:"jn",
    
}
let printFullName=function(hometown,state){
    console.log(this.firstName+" "+this.lastName+"from"+hometown+","+state);
}
printFullName.call(name1,"wedd","uewh");
let name2={
    firstName:"dek",
    lastName:"jkr",
}
//function barrowing
printFullName.call;(name2,"jjwd","ukew");
//second argument as array list
printFullName.apply(name2,["jjwd","ukew"]);
//create a copy of full name  and bind to name2 object
//return method which can display later
//crete a copy which can be invoke later rather than invoking at the same
let printMyName=printFullName.bind(name2,"mun","hwiue");
console.log(printMyName);
printMyName();
