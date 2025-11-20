function add(a){   //function currying
    return function(b){
        return function(c){
            return a+b+c;
        };
    };
}
// let result=add(4)(5)(6);
// console.log(result);
let r1=add(4);
console.log(typeof(r1));
let r2=r1(5);
console.log(typeof(r2));
let r3=r2(6);
console.log(typeof(r3));
console.log(r3);