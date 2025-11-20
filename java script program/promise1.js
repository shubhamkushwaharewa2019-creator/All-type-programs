console.log("piyush has a ticket");
console.log("abhishek has a ticket");
let p=new Promise(function(resolve,reject){
   setTimeout(function(){
    resolve("shubham has a ticket")
   }, 2000);   // we can use set timeout because the task is very short otherwise no need to write the method of set timeout.
});
p.then(function(rehan){
    console.log(rehan);
    console.log("I want to pizza");
})
console.log("aman has aticket");
console.log("sumit has a ticket");
