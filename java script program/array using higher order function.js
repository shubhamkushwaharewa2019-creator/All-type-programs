let arr=[2,4,6,8];
let anuj=[];
let v;
function dbl(val){
    return val*2;
}
function hofn(a,cb){
    for(i=0; i<a.length; i++){
        v=cb(a[i]);
        anuj.push(v);
    }
}
hofn(arr,dbl);
console.log(arr);
console.log(anuj);