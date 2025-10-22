/*const p1=new Promise((resolve,reject)=>{
    setTimeout(()=>resolve("p1 success"),3000);
})
const p2=new Promise((resolve,reject)=>{
    setTimeout(()=>resolve("p2 success"),1000);
})
const p3=new Promise((resolve,reject)=>{
    setTimeout(()=>resolve("p3 success"),2000);
})*/

const p1=new Promise((resolve,reject)=>{
    // setTimeout(()=>resolve("p1 success"),3000);
    setTimeout(()=>reject("p1 fail"),2000);
})
const p2=new Promise((resolve,reject)=>{
    setTimeout(()=>reject("p2 fail"),1000);
    // setTimeout(()=>resolve("p2 success"),1000);
    // setTimeout(()=>resolve("p2 success"),10000);
})
const p3=new Promise((resolve,reject)=>{
    // setTimeout(()=>resolve("p3 success"),2000);
    // setTimeout(()=>reject("p3 fail"),2000);
    setTimeout(()=>reject("p3 fail"),1000);
})
/*Promise.all([p1,p2,p3]).then(res=>{
    console.log(res);
})*/
/*Promise.allSettled([p1,p2,p3]).then(res=>{
    console.log(res);
})*/
/*Promise.race([p1,p2,p3]).then(res=>{
    console.log(res);
})*/
Promise.any([p1,p2,p3]).then(res=>{
    console.log(res);
})
.catch((err)=>{
    console.error(err);
    //for aggregate errors
    console.log(err.errors);
})
