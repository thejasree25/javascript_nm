const arr=[5,1,3,2,6];
function findsum(arr){
    let sum=0;
    for(let i=0;i<arr.length;i++){
        sum+=arr[i];
    }
    return sum;
}
console.log(findsum(arr));
//curr represents each element
//acc is used to accumulate the result we got
const output=arr.reduce(function (acc,curr){
    acc=acc+curr;
    return acc;
},0)
//second argument is initial value for the accumilator


function findMax(arr){
    let max=0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]>max){
            max=arr[i]
        }
        return max;
    }
}
console.log(findMax(arr));
const outpu=arr.reduce(function (max,curr){
      if(curr>max){
        max=curr;
      }
      return max;
},0)
console.log(outpu);



const users=[
    {firstName:"theja",lastName:"sree",age:21},
    {firstName:"kir",lastName:"kumar",age:20},
];
//list of full names
const outp=users.map(x=>x.firstName+x.lastName);
console.log(outp);
//how many users has particular age
//if we have an array you need  to iterate through array and come up to a single value use reduce
const oju=users.reduce(function(acc,curr){
    if(acc[curr.age]){
       acc[curr.age]=acc[curr.age]+1;
    }
    else{
        acc[curr.age]=1
    }
},{})
console.log(oju);


//first name of all peoples whose age is less than 30
const oulk=users.filter((x)=>x.age<30).map((x)=>x.firstName);
console.log(oulk);
//same use the reduce