function sum(y){
    console.log(typeof(y));
    y();
}
const x=function(){
    console.log(54);
}
sum(x);
console.log(typeof(x))
