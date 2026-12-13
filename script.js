// Dummy array for testing.
const numbers = [12, 7, 25, 4, 18, 9, 30, 11];

// Arrow function: finds the maximum number in an array.
const findMaximum = (arr) => {
  return Math.max(...arr);
};

// Anonymous function expression: calculates the sum of array elements.
const calculateSum = function(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return sum;
};

// Function declaration: counts the odd numbers in an array.
function countOddNumbers(arr) {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      count++;
    }
  }

  return count;
}

// Run all operations and display results in the console.
function displayResults() {
  console.clear();

  console.log("Array:", numbers);
  console.log("Maximum number:", findMaximum(numbers));
  console.log("Sum of all elements:", calculateSum(numbers));
  console.log("Count of odd numbers:", countOddNumbers(numbers));
}

document.getElementById("runButton").addEventListener("click", displayResults);

// Display the results automatically when the page loads.
displayResults();
