//Arithmatic oparators

let a = 40; b = 10;

console.log(a + b); // (addition)
console.log(a - b); // (subtraction)
console.log(a * b); // (multiplication)
console.log(a / b); // (division)
console.log(a % b); // (remainder)


// example


let number = 7;


if (number % 2 === 0) {
  console.log(number + " is even");
} else {
  console.log(number + " is odd");
}


// Take a number
let num = 8;

// Check if it's even or odd
if (num % 2 === 0) {
  console.log(num + " is even");
} else {
  console.log(num + " is odd");
}





// Assignment oparators

let num1 = 10;

num1 = 20;
num1 += 12;
num1 -= 5;

//Example

let money = 200;

// buying something
money -= 60;
console.log("After buying:", money);

//adding some money
money += 100;
console.log("After adding:", money);





// Comparision oparetors

let h = "6";
h1 = 6;

console.log(h == h1); //only checks value
console.log(h === h1); //checks value + type
console.log(h > h1);
console.log(h <= h1);

//Exammple

let age = 22;

if (age >= 18) {
  console.log("your old is enough to drive");
  
}
else {
  console.log("your old is not enough to drive");
  
}




// Logical Oparetors

let c = 30;

console.log(c > 20 && c < 40); // And: both must be true
console.log(c > 25 || c < 20); // or: at least one condition is true
console.log(!(c > 20));  // not: reverse the result

//Example

let yourAge = 24;
if (yourAge > 18 && yourAge < 30) {
   console.log("your age is between 18 and 30 ");
}
else {
  console.log("your age is not between 18 and 30");
  
} 




