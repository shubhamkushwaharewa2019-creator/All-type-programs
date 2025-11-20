// #include<iostream>
// using namespace std;
// int main(){
//     int num=543;
//     int d1=543%10;
//     num=(num/10);
//     cout<<"d1: "<<d1<<endl;
//     cout<<"num: "<<num<<endl;
//     int d2=(num%10);
//     cout<<"d2: "<<d2<<endl;
//     int d3=(num%10);
//     cout<<"d3: "<<d3<<endl;
//     cout<<"sum of: "<<d1+d2+d3;
//     return 0;
// }
#include<iostream>
using namespace std;
int main(){
    int num=543;
    int sum=0;
    int d1=0;
    while(num>0){
        d1=num%10;
        sum=sum+d1;
        num=num/10;
    }
    cout<<sum;
    return 0;
}