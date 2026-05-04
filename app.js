// Task 1 : Initialize the Array
const greetings = new Array(7).fill("Hello");
console.log(greetings);


// Task 2 : Update the Array
greetings.fill("Hi", 0, 3);
console.log(greetings);



// Task 3: Populate the Array with a for Loop
const numbers = new Array(5);

for (let i = 0; i < numbers.length; i++) {
  numbers[i] = i * 10;
}

console.log(numbers);