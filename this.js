// "use strict";
// console.log(this);
// function x(){
//     console.log(this);
// }
// x();
// window.x();


//inside objects
// const obj={
//     a:10,
//     x:function (){
//         // console.log(this);
//         console.log(this.a);
//     }
// }
// obj.x();//obj




// const student={
//         name:"theja",
//         printName:function (){
//             // console.log(this);
//             console.log(this.name);
//         }
//     }
// student.printName();


// const student2={
//     name:"thejasree",
    
// }


//call apply bind methods (sharing methods)
// student.printName.call(student2);//value of this is student 2
// student.printName();
// const obj2={
//     a:20,
//     x:()=>{
//         console.log(this);
//     }
// }
// obj2.x();


const obj3={
    a:20,
    x:function (){
        const y=()=>{
            //obj3
            console.log(this);
        }
        y();
    }
}
obj3.x();