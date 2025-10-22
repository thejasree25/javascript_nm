//callback function
// document.getElementById("clickme").addEventListener("click",function xyz(){
//   console.log("button clicked");
// })

//interview question count of button clicked
//not best way to use the global variables for the  count incresae
// let count=0;
// document.getElementById("clickme").addEventListener("click",function xyz(){
//     console.log("button clicked",++count);
//   })

function attachEventListener(){
    let count=0;
    document.getElementById("clickme").addEventListener("click",function xyz(){
        console.log("button clicked");
      })
}
attachEventListener();