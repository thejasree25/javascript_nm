{
    //compound statement
    var a=10;
    console.log(a);
}
if(true) console.log("theja");
//block scope
{
    //var is global scope we can access them in outside
    var a=10;
    //we can access the let and const inside the block
    let b=20;
    const c=30;
    console.log(a);
    console.log(b);
    console.log(c);
}
console.log(a);
console.log(b);
console.log(c);