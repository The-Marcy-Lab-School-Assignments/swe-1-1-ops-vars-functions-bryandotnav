const {
  calculateArea,
  isEven,
  convertToFahrenheit,
  createGreeting,
  getInitials,
  formatPrice,
  getLarger,
  isValidAge,
} = require('./from-scratch');

// Test your functions here!
calculateArea(3,4);
console.log(isEven(10));
convertToFahrenheit(30);
createGreeting('bryan');
getInitials('Bryan', 'Navarro');
console.log(formatPrice(5));
console.log(getLarger(3, 2));
console.log(isValidAge(121));