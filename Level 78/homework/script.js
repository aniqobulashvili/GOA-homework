 //forEach() გადაუვლის მასივის თითოეულ ელემენტს და ასრულებს ფუნქციას.

// let numbers = [3, 6, 9, 12, 15];

// numbers.forEach(function(num) {
//   console.log(num);
// });

//map() ამუშავებს თითოეულ ელემენტს და აბრუნებს ახალ მასივს შეცვლილი მნიშვნელობებით.

// let nums = [2, 4, 6, 8];

// let doubled = nums.map(function(num) {
//   return num * 2;
// });

// console.log(doubled);

// // filter() აბრუნებს ახალ მასივს, რომელშიც მხოლოდ ის ელემენტები რჩება, რომელთა მიმართაც პირობა (num % 2 === 0) true-ს აბრუნებს.

// let numbers = [1, 2, 3, 4, 5, 6, 7, 8];

// let evenNumbers = numbers.filter(function(num) {
//   return num % 2 === 0;
// });

// console.log(evenNumbers);

// toUpperCase() სტრიქონს გადააქვს დიდ ასოებად, ხოლო map() ინახავს შედეგებს ახალ მასივში.

// let words = ["cat", "dog", "bird"];

// let upperWords = words.map(function(word) {
//   return word.toUpperCase();
// });

// console.log(upperWords);

// let nums = [5, 11, 18, 3, 20, 7];

// let greaterThanTen = nums.filter(function(num) {
//   return num > 10;
// });

// console.log(greaterThanTen);