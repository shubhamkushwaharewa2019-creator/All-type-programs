// function Person(name, age) {
//   this.name = name;
//   this.age = age;
// }

// const p1 = new Person("Subham", 26);
// console.log(p1.name);
// console.log(p1.age);

function show(name,age,address,mobilenumber){
    this.name= name;
    this.age=age;
    this.address=address;
    this.mobilenumber=mobilenumber;
}
const p1=new show("subham",26,"rewa",8827978797);
console.log(p1.address);
console.log(p1.age);
console.log(p1.mobilenumber);
console.log(p1.name);