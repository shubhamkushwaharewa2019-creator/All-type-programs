function add(a,b,cb){
    console.log(a+b);
    cb();
}
add(5,6,function(){
    console.log("jay shree ram")
});