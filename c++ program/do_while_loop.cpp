// #include <iostream>
// using namespace std;

// int main() {
//     int i = 1;

//     do {
//         cout << "2 x " << i << " = " << 2 * i << endl;
//         i++;
//     } while (i <= 10);

//     return 0;
// }

// #include<iostream>
// using namespace std;
// int main()
// {
//   int i=1,num;
//   do{
//     cout<<"enter the number"<<num*i<<endl;
//     i++;
//   }  while(i<=10);
//   return 0;
// }

#include <iostream>
using namespace std;
int main()
{
    int num, i = 1;

    cout << "Enter a number: ";
    cin >> num;

    do
    {
        cout << num << " x " << i << " = " << num * i << endl;
        i++;
    } while (i <= 10);

    return 0;
}
