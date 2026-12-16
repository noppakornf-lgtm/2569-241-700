// string number boolean
//let เปลี่ยนค่าได้
let name1 = "John Doe";

let age1 = 30;

let isStudent1 = true;

let surname = "Jane Smith";

//const เปลี่ยนค่าไม่ได้
const Pi = 3.14;

console.log("Name:", name1)
console.log("Age:", age1)
console.log("Is Student:", isStudent1)

/*
    +
    -
    *
    /
    %
*/

console.log("name1 + surname:", name1 + " " + surname);
console.log("age1 + 5:", age1 + 5);
console.log("age1 - 5:", age1 - 5);
console.log("age1 * 2:", age1 * 2);
console.log("age1 / 2:", age1 / 2);
console.log("age1 % 7:", age1 % 7);

/**
 * Comparison Operators
 * ==
 * !=
 * <
 * >
 * <=
 * >=
 */

let num1 = 10;
let num2 = 20;

let total = num1 + num2;

console.log(total);

//if else condition
if (num1 > num2) {
    console.log("num1 is greater than num2");
} else {
    console.log("num1 is not greater than num2");
}
if (num1 == num2) {
    console.log("มันเท่ากัน");
} else {
    console.log("มันไม่เท่ากัน");
}
// if else if condition
if (num1 > num2) {
    console.log("num1 is greater than num2");
} else if (num1 < num2) {
    console.log("num1 is less than num2");
}
else {
    console.log("num1 is equal to num2");
}

let score = 85;
if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else {
    console.log("Grade: C");
}