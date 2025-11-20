#include <iostream>
using namespace std;

int main()
{
    int marks[5] = {85, 90, 78, 88 ,92};

    for (int i = 0; i <= 5; i++)
    {
        cout << "Marks of student " << i  << " = " << marks[i] << endl;
    }
    int array[4] ={10,20};
    cout<<"sum of two array = "<<marks[2]+array[1];
    return 0;
}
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
