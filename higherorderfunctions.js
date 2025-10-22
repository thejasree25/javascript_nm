//x is call back function
function x(){
    console.log("namaste");
}
//y is higher order function
function y(x){
    x();
}

// const radius=[3,1,2,4];
// const calculateArea=function (radius){
//     const output=[];
//     for(let i=0;i<radius.length;i++){
//         output.push(Math.PI*radius[i]*radius[i]);
//     }
//     return output;
// }
// console.log(calculateArea(radius));


// const calculateCircumeference=function (radius){
//     const output=[];
//     for(let i=0;i<radius.length;i++){
//         output.push(2*Math.PI*radius[i]);
//     }
//     return output;
// }
// console.log(calculateCircumeference(radius));


// const calculateDiameter=function (radius){
//     const output=[];
//     for(let i=0;i<radius.length;i++){
//         output.push(2*radius[i]);
//     }
//     return output;
// }
// console.log(calculateDiameter(radius));





//updated code
const  area=function (radius){
    return Math.PI*radius*radius;
};
const circumference=function(radius){
    return 2*Math.PI*radius;
};
const diameter=function(radius){
    return 2*radius;
};
const radius=[3,1,2,4];
// const calculate=function (radius,logic){
//     const output=[];
//     for(let i=0;i<radius.length;i++){
//         output.push(logic(radius[i]));
//     }
//     return output;
// };



//exactly similar to map
Array.prototype.calculate=function (logic){
    const output=[];
    for(let i=0;i<this.length;i++){
        output.push(logic(radius[i]));
    }
    return output;
};

// const calculateArea=function (radius){
//     const output=[];
//     for(let i=0;i<radius.length;i++){
//         output.push(Math.PI*radius[i]*radius[i]);
//     }
//     return output;
// };
// console.log(calculateArea(radius));
// console.log(calculate(radius,area))
// console.log(calculate(radius,circumference));
// console.log(calculate(radius,diameter));
console.log(radius.map(area));
console.log(radius.calculate(area));