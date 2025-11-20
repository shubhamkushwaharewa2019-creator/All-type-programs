function f1(x){
    console.log(x);
    if (x==10){
        console.log("done")
        return;}
    f1(++x);
    
}
f1(1);