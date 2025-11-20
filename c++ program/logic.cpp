#include <iostream>
using namespace std;

int main()
{   int x=5,y=4,c=2,a=10,a1,a2;
    a1=x&a+ ++y +c| a++;
    cout<<"a1="<<a1<<endl;
    cout<<"a="<<a<<endl;
    a2=++a + a++ + ++c+ c++ + ++c + ++a;
    cout<<"a2="<<a2<<endl;
    cout<<"a="<<a<<endl;
    cout<<"c="<<c<<endl;
    return 0;
}