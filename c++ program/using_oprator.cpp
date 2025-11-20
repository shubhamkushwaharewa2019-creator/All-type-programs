#include <iostream>
using namespace std;

int main() {
    int marks[5];  
    marks[0] = 85;
    marks[1] = 90;
    marks[2] = 75;
    marks[3] = 80;
    marks[4] = 95;
    for(int i = 0; i < 5; i++) {
        cout << "Marks[" << i << "] = " << marks[i] << endl;
    }

    return 0;
}
