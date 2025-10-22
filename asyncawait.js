/*const p=new Promise((resolve,reject)=>{
    resolve("promise receives value");
})
async function getData(){
    return p;
}
*/
// async function getData(){
//     return "javascript";
// }
// const data=getData();
// data.then(res=>console.log(res));


/*const p=new Promise((resolve,reject)=>{
    resolve("promise receives value");
})
//async await
async function handlepromise(){
    const val=await p;
    console.log(val);
}
handlepromise();
*/



//after 10 seconds all are printed 
// const p=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("promise receives value");
//     },10000)
// })
// const p1=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("promise receives value1");
//     },5000)
// })
//but when we give first promise has the calue 5 sec and 2 nd one has 10 seconds first 5 seconds will be executed then
//10 seconds will be executed
const p=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("promise receives value");
    },5000)
})
const p1=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("promise receives value1");
    },10000)
})
//async await
async function handlepromise(){
    console.log("hello world");
    //js engine waiting for promise to resolve
    const val=await p;
    console.log("namaste javascript");
    console.log(val);

    // const val1=await p;
    // console.log("namaste javascript1");
    // console.log(val1);
    const val2=await p1;
    console.log("namaste javascript2");
    console.log(val2);
}
handlepromise();




// const p=new Promise((resolve,reject)=>{
//     resolve("promise receives value");
// })
// const p=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("promise receives value");
//     },1000)
// })
//async await
// function getData(){
    //js engine not wait for promise to resolve
    //promise will resolve after 10 secs
    //normal promises
//     p.then((res)=>console.log(res));
//     console.log("namaste javascript")
// }
// getData();