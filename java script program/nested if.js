let hindi = 75;
let english = 45;
let math = 98;
let science = 100;

let total = hindi + english + math + science;
let percentage = (total / 400) * 100;

if (hindi >= 33) {
    if (english >= 33) {
        if (math >= 33) {
            if (science >= 33) {
                console.log("You Passed!");
                console.log("Total Marks = " + total + "/400");
                console.log("Percentage = " + percentage + "%");
            } else {
                console.log("Fail in Science");
            }
        } else {
            console.log("Fail in Math");
        }
    } else {
        console.log("Fail in English");
    }
} else {
    console.log("Fail in Hindi");  
}
// .toFixed(2)