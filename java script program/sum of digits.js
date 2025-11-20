let num=543;
let sum=0;
let d1=0;
while(num>0){
    
    d1=num%10;
    sum=sum+d1;
    num=parseInt(num/10);
    
}
console.log(sum);