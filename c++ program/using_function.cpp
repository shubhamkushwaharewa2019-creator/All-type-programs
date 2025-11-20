#include <iostream>
using namespace std;

void sub()
{
    int a = 30;
    int b = 20;
    int c;
    c = a + b;
    cout << "first number:" << a << endl;
    cout << "second number:" << b << endl;
    cout << "sum of two number:" << c << endl;
}

void sum()
{
    int a = 10;
    int b = 20;
    int c;
    c = a - b;
    cout << "First Number: " << a << endl;
    cout << "Second Number: " << b << endl;
    cout << "sub of two number:" << c << endl;
}

int main()
{

    sum();
    sub();
    return 0;
}