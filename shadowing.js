// var a=20;
// {
//     //var a shadows the ouside variable a
//     var a=10;
//     let b=20;
//     const c=30;
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }
// console.log(a);
//example 2
    


// let b=20;
// {
//     //var a shadows the ouside variable a
//     var a=10;
//     let b=40;
//     const c=30;
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }
// console.log(b);



//function shadowing
// const c=20;
// {
//    function x(){
//     const c=30;
//     console.log(c);
//    }
// }
// x();
// console.log(c);
// x();


//illegal shadowing
// let a=20;
// {
//     let a=30;
//     console.log(a);
// }
// console.log(a);


//lexical 
const a=20;
{
    const a=100;
    {
       const a=200;
       console.log(a);
    }
    console.log(a);
}
