function calculateSimpleInterest() {
  var amount = askAmount();

  function askAmount() {
    var amount = Number(prompt("Enter the positive amount: "));
    if (isNaN(amount) || amount <= 0) return askAmount();
    else return amount;
  }

  // console.log('Amount:', amount);

  function askInterestRate() {
    var interestRate = Number(prompt("Enter the positive interest rate: "));
    if (isNaN(interestRate) || interestRate < 0) return askInterestRate();
    return interestRate;
  }

  var interestRate = askInterestRate();

  function askNoofYrs() {
    var years = Number(prompt("Enter the positive number of years: "));
    if (isNaN(years) || years < 0) return askNoofYrs();
    return years;
  }

  var noOfYrs = askNoofYrs();

  var simpleInterest = (amount * interestRate * noOfYrs) / 100;

  document.getElementById("si").textContent +=
    `Your simple interest is ${simpleInterest}`;
}

// --------------------------------------------------------------------------

function checkPalindrome() {
  var text = prompt("Enter some text");

  var isPalindrome = true;

  for (var i = 0; i < text.length / 2; i++) {
    if (text.charAt(i) != text.charAt(text.length - i - 1)) {
      isPalindrome = false;
      break;
    }
  }

  document.getElementById("palindrome").textContent += `Your entered text is ${
    isPalindrome ? "palindrome" : "not palindrome"
  }`;
}

// ---------------------------------------------------------------------------

function calculateAreaOfCircle() {
  var radius = askRadius();

  function askRadius() {
    var radius = Number(prompt("Enter positive radius of a circle"));
    if (isNaN(radius) || radius < 0) return askRadius();
    else return radius;
  }

  var areaOfCircle = Math.PI * radius * radius;

  document.getElementById("circle").textContent +=
    `Your area of circle is ${areaOfCircle}`;
}

// ----------------------------------------------------------------------------

var originalObject = {
  name: "Sourav",
  college: "JIMS",
  location: "Delhi",
};

var copyObject = JSON.stringify(originalObject);
copyObject = JSON.parse(copyObject);

// copyObject.name = "Sourav Goyal";

console.log("Copy Object:", copyObject);

// -----------------------------------------------------------------------------

var employees = [
  {
    name: "Aditya",
    age: 22,
    salary: 300,
    dob: "18/12/1999",
  },
  {
    name: "Rohit",
    age: 28,
    salary: 400,
    dob: "05/08/1995",
  },
  {
    name: "Priya",
    age: 25,
    salary: 3800,
    dob: "12/03/1998",
  },
  {
    name: "Neha",
    age: 30,
    salary: 5200,
    dob: "22/11/1993",
  },
  {
    name: "Amit",
    age: 35,
    salary: 6500,
    dob: "09/06/1988",
  },
  {
    name: "Suresh",
    age: 28,
    salary: 420,
    dob: "14/02/1995",
  },
  {
    name: "Kavya",
    age: 25,
    salary: 3900,
    dob: "30/07/1998",
  },
  {
    name: "Rahul",
    age: 22,
    salary: 7200,
    dob: "10/01/2000",
  },
  {
    name: "Pooja",
    age: 19,
    salary: 410,
    dob: "19/09/1996",
  },
  {
    name: "Vikram",
    age: 35,
    salary: 6800,
    dob: "03/04/1988",
  },
  {
    name: "Anjali",
    age: 32,
    salary: 5600,
    dob: "16/05/1991",
  },
];

var employeesWithGreaterSalary = employees.filter((emp) => emp.salary > 5000);
// console.log("Employees with more than 5000 salary", employeesWithGreaterSalary);

// ----------------------------------------------------------------------------

var employeesAsPerAge = {};

employees.forEach((emp) => {
  if (!employeesAsPerAge[emp.age]) {
    employeesAsPerAge[emp.age] = [];
  }

  employeesAsPerAge[emp.age].push(emp);
});

// console.log("Employees as per age:",employeesAsPerAge);

// --------------------------------------------------------------------------------

var employeesWithIncrementedSalary = employees
  .filter((emp) => emp.salary < 1000 && emp.age > 20)
  .map((emp) => {
    emp.salary = emp.salary * 5;
    return emp;
  });

console.log("Employees with incremented salary",employeesWithIncrementedSalary);
