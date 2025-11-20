
// mark1 = 35;
// mark2 = 50;
// mark3 = 70;
// mark4 = 87;
// mark5 = 92;

// // Grade for mark1
// if (mark1 >= 90) {
//     console.log("Marks: " + mark1 + " - Grade: A");
// } else {
//     if (mark1 >= 80) {
//         console.log("Marks: " + mark1 + " - Grade: B");
//     } else {
//         if (mark1 >= 70) {
//             console.log("Marks: " + mark1 + " - Grade: C");
//         } else {
//             if (mark1 >= 50) {
//                 console.log("Marks: " + mark1 + " - Grade: D");
//             } else {
//                 console.log("Marks: " + mark1 + " - Grade: f");
//             }
//         }
//     }
// }
// // Grade for mark2
// if (mark2 >= 90) {
//     console.log("Marks: " + mark2 + " - Grade: A");
// } else {
//     if (mark2 >= 80) {
//         console.log("Marks: " + mark2 + " - Grade: B");
//     } else {
//         if (mark2 >= 70) {
//             console.log("Marks: " + mark2 + " - Grade: C");
//         } else {
//             if (mark2 >= 50) {
//                 console.log("Marks: " + mark2 + " - Grade: D");
//             } else {
//                 console.log("Marks: " + mark2 + " - Grade: f");
//             }
//         }
//     }
// }
// // Grade for mark3
// if (mark3 >= 90) {
//     console.log("Marks: " + mark3 + " - Grade: A");
// } else {
//     if (mark3 >= 80) {
//         console.log("Marks: " + mark3 + " - Grade: B");
//     } else {
//         if (mark3 >= 70) {
//             console.log("Marks: " + mark3 + " - Grade: C");
//         } else {
//             if (mark3 >= 50) {
//                 console.log("Marks: " + mark3 + " - Grade: D");
//             } else {
//                 console.log("Marks: " + mark3 + " - Grade: f");
//             }
//         }
//     }
// }
// // Grade for mark4
// if (mark4 >= 90) {
//     console.log("Marks: " + mark4 + " - Grade: A");
// } else {
//     if (mark4 >= 80) {
//         console.log("Marks: " + mark4 + " - Grade: B");
//     } else {
//         if (mark4 >= 70) {
//             console.log("Marks: " + mark4 + " - Grade: C");
//         } else {
//             if (mark4 >= 50) {
//                 console.log("Marks: " + mark4 + " - Grade: D");
//             } else {
//                 console.log("Marks: " + mark4 + " - Grade: f");
//             }
//         }
//     }
// }
// // Grade for mark5
// if (mark5 >= 90) {
//     console.log("Marks: " + mark5 + " - Grade: A");
// } else {
//     if (mark5 >= 80) {
//         console.log("Marks: " + mark5 + " - Grade: B");
//     } else {
//         if (mark5 >= 70) {
//             console.log("Marks: " + mark5 + " - Grade: C");
//         } else {
//             if (mark5 >= 50) {
//                 console.log("Marks: " + mark5 + " - Grade: D");
//             } else {
//                 console.log("Marks: " + mark5 + " - Grade: f");
//             }
//         }
//     }
// }
// h=75;
// e=45;
// m=98;
// s=100;
// total=h+e+m+s;
// per=total/100*4;
// if(per<33){
//     console.log("fail")
// }
//  if(per>=33&& per<50){
//     console.log("pass with third devision")
//  }else{

//  }

// let hindi = 75;
// let english = 45;
// let math = 98;
// let science = 100;

// let total = hindi + english + math + science;
// let percentage = (total / 400) * 100;

// if (hindi >= 33) {
//     if (english >= 33) {
//         if (math >= 33) {
//             if (science >= 33) {
//                 console.log("You Passed!");
//                 console.log("Total Marks = " + total + "/400");
//                 console.log("Percentage = " + percentage.toFixed(2) + "%");
//             } else {
//                 console.log("Fail in Science");
//             }
//         } else {
//             console.log("Fail in Math");
//         }
//     } else {
//         console.log("Fail in English");
//     }
// } else {
//     console.log("Fail in Hindi");
// }

h = 75;
e = 45;
m = 98;
s = 100;
total = h + e + m + s;
console.log("total marks", total);
per = (total / 400) * 100;
if (per < 33) {
    console.log("fail");
}
if (per >= 33) {
    console.log("pass");
    if (per >= 33 && per < 50) {
        console.log("pass with third devision");
    } else if (per >= 50 && per < 60) {
        console.log("pass with second devision");
    } else if (per >= 60 && per <= 100) {
        console.log("pass with first devision");
    }

}
