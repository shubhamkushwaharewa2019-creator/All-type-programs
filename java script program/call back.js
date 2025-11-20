function f1(callback) {
    console.log("hello");
    console.log(typeof(y));
    callback();
}

// let x= function(){
//     console.log("i am x function");
// }
f1( function(){
    console.log("i am x function");
});