// function car(n,c){
//     this.model=n;
//     this.color=c;
// }
// car.prototype.start=function(){
//     console.log("this car is: ", this.model,this.color);;
// }

let c1= new Car("i20","white");
let c2= new car("i20","blue");
console.log(c1.model==c2.model);
console.log(c1.start===c2.start);