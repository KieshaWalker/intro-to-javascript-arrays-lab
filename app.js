/*
Exercise 1: Define an empty array

1) Create an empty array and assign it to a variable called `foods`.

Exercise 1 has been completed for you:
*/

const foods = [];  

console.log('Exercise 1 result:', foods);

/*
Exercise 2:
*/


foods.push('pizza');
foods.push('cheeseburger');

console.log('Exercise 2 result:', foods);

/*
Exercise 3: 
*/



foods.unshift('taco');
console.log('Exercise 3 result:', foods);



/*
Exercise 4: 
*/

const favFood = foods[1]; // 'pizza' is at index 1  after the unshift
console.log('Exercise 4 result:', favFood);


/*
Exercise 5: 
*/
foods.splice(2, 0, 'tofu'); // Insert 'tofu' at index 2; 0 means no items are removed
console.log('Exercise 5 result:', foods);


//Exercise 6: Replace elements


foods.splice(1, 1, 'sushi', 'cupcake'); // Replace 'pizza' with 'sushi' and 'cupcake'
console.log('Exercise 6 result:', foods);
// 1, 1, represents the index to start replacing at and the number of items to remove


// testing

foods.splice(0, 2, 'apple', 'banana'); // Replace 'taco' and 'sushi' with 'apple' and 'banana'
console.log('Exercise 7 result:', foods);





/*
Exercise 7: 
*/

const yummy = foods.slice(2, 4); // 2, 4 represents the start and end indices for slicing (new array)

console.log('Exercise 7 result:', yummy);



/*
Exercise 8: Finding an index

*/

const soyIdx = foods.indexOf('tofu'); // this locates the index of 'tofu' and assigns it to soyIdx
console.log('Exercise 8 result:', soyIdx); // logs the location of 'tofu' in the foods array



/*
Exercise 9: Joining elements

1) Use the `join()` method to concatenate the strings in the `foods` array, 
   separated by ' -> '. 

2) Assign the result to a variable called `allFoods`. 

Note: The final result should log as:
'taco -> sushi -> cupcake -> tofu -> cheeseburger'

Complete Exercise 9 in the space below:
*/  

const allFoods = foods.join(' -> '); // this joins the foods array elements into a string with ' -> ' as separator
console.log('Exercise 9 result:', allFoods);



/*
Exercise 11: Odd numbers from an array

*/
const nums = [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90];
const odds = [];

nums.forEach(num => {
  if (num % 2 !== 0) {
    odds.push(num);
  }
});

console.log('Exercise 11 result:', odds);   


/*
Exercise 12: FizzBuzz with arrays

*/
const fizz = [];
const buzz = [];
const fizzbuzz = [];

nums.forEach(num => {
  if (num % 3 === 0) { // 3 === 0 means the number is divisible by 3 because of the modulo operator which is '%'. '%' means 
  // the remainder of the division
    fizz.push(num);
  }
  if (num % 5 === 0) {
    buzz.push(num);
  }
  if (num % 15 === 0) {
    fizzbuzz.push(num);
  }
});

console.log('Exercise 12 result:', { fizz, buzz, fizzbuzz });

/*
Exercise 13: Retrieve the Last Array

*/

const numArrays = [
	[100, 5, 23],
	[15, 21, 72, 9],
	[45, 66],
	[7, 81, 90]
];
const numList = numArrays[numArrays.length - 1];

console.log('Exercise 13 result:', numList);


/*
Exercise 14: Accessing within nested arrays


*/
const num = numArrays[2][1]; //  2 is the index of the array and 1 is the index of the element in that array or '66' 
console.log('Exercise 14 result:', num);


/*
Exercise 15: Nested array sum

1) Use nested loops or `forEach()` methods to sum up all numbers within 
   `numArrays` nested arrays.
   
2) Assign the sum to a variable called `total`.

Hint: Be sure to declare and initialize the total variable before the iterations.

Complete Exercise 15 in the space below:
*/
let total = 0;

numArrays.forEach(innerArray => {
  innerArray.forEach(num => {
    total += num;// this is adding each number to the total with the '+=' operator
  });
});

console.log('Exercise 15 result:', total);

