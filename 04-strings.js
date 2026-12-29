//Escape sequence
let message = 'Hello, World!';
console.log(message);

let message1 = 'Hello\'s World!';
console.log(message1);

let message2 = 'Hello this\nis my World!';
console.log(message2);

let message3 = 'Hello this\tis my World!';
console.log(message3);

//Concatenation
let firstName = 'John';
let lastName = 123;
let fullName = firstName.concat('\t',lastName);
console.log(fullName);
let fullName1 = lastName.toString().concat(firstName);
console.log(fullName1);

//Concatenation using + operator
let fullName2 = firstName + lastName;
console.log(fullName2 + " last example");

//Template literals - to get the value of a variable inside a string dinamically we can use template literals
let fullName3 = `${firstName} ${lastName}`;
console.log(fullName3);

//Length of a string
let str = "Hello, World!";
console.log(str.length);

//Accessing characters in a string
console.log(str[0]); // H
console.log(str.charAt(0)); // H

//String methods
console.log(str.toUpperCase()); // HELLO, WORLD!
console.log(str.toLowerCase()); // hello, world!
console.log(str.indexOf('World')); // 7
console.log(str.includes('Hello')); // true
console.log(str.startsWith('Hello')); // true
console.log(str.endsWith('!')); // true 
//slice method - accept negative index as well
let str1 = "Hello, World!";
console.log(str1.slice(0, 5)); // Hello
console.log(str1.slice(7)); // World!
console.log(str1.slice(-6)); // World!
console.log(str1.slice(-6, -1)); // World

//substring method - wont accept negative index
console.log(str1.substring(0, 5)); // Hello
console.log(str1.substring(7)); // World!   

//String reverse
let str2 = "Hello, World!";
let reversedStr = str2.split('').reverse().join('');
console.log(reversedStr); // !dlroW ,olleH  