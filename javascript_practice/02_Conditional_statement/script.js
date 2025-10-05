// (a) if/ else if / else

  
let num = 30;
if (num > 20) {
  console.log("its true");
}  
else {
  console.log("its false");
  
}

//example
let marks = 56;

if (marks >= 80) {
  console.log("grade is A+");
} else if (marks >= 70) {
  console.log("grade is A");
} else if (marks >= 60) {
  console.log("grade is A-");
} else if (marks >= 33 && marks <= 59) {
  console.log("passed");
} else {
  console.log("failed");
  
}


// (b) switch statement

let person = "sobuj";

switch (person) {
  case "abir":
    console.log("60%");
    break;
  case "sobuj":
    console.log("80%");
    break;
  case "hamim":
    console.log("75%");
    break
  default:
    console.log("unknown person");
}