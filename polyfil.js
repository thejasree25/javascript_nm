let name={
    firstName:"theja",
    lastName:"sree"
}
let printName=function (hometown,state,country){
    console.log(this.firstName+" "+this.lastName+","+hometown+" ,"+state+","+country);

}
let prinMyName=printName.bind(name,"dehra");
prinMyName("uttarkhand","india");
//each and every method has access to thise methods function.prototype
// each and every method has access to Function.prototype
Function.prototype.mybind = function (...args) {
    // this -> printName
    let obj = this;
    params=args.slice(1);
    return function (...args) {
        //pass only one argument
        // obj.call(args[0]);  // bind "this" correctly
        // obj.apply(args[0],params); 
        obj.apply(args[0],[...params,...args]); 
    };
};

let prinMyName2 = printName.mybind(name,"dehra","uttarkhand");
prinMyName2("india");