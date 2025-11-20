function f1(x) {             //recursion function
    console.log(x);
    if (x == 10) 
        return;
    f1(++x);
}
f1(1);
