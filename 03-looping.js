let number = 10;

while (number) { // true here when number is truthy (non-zero)
  console.log(number); // 10, 9, ..., 1
  number--; // 9, 8, ..., 0 (falsy)
}