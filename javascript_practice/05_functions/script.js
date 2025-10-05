//function basics

function greet(name) {
  return `my name is, ${name}!`;
}

console.log(greet("Adib"));



// perameters and return

function multiply(a, b) {
  return a * b;
}

let result = multiply(8, 9);
console.log("multiply:", result);


// Arrow function

const addition = (x, y) => {
  return x + y;
}
console.log(addition(10, 20));



// scope function

let h = 10; // global scope
function test() {
  let n = 25; // local scope
  console.log(h + n);
}
test();



// Recursive function

function countDown(num) {
  if (num === 2) {
    console.log(num);
    console.log('done');
    return
  }
    
  console.log(num);
  countDown(num - 2);
  
}
countDown(20);

// namota

function namota(num1, i = 1) {
  if (i > 10) {
    return;
  }
  console.log(`${num1} x ${i} = ${num1 * i}`);
  namota(num1, i+1)
  
  
}
namota(5);




// callback function


function checkAmount(amount, callback) {
  if (amount > 500 && amount < 1000) {
    callback(amount);
  }
  else {
    console.log("It will do a simple log");
  }
}
function theAmount(value) {
  console.log("callback amount is:", value);
  
}
checkAmount(700, theAmount)