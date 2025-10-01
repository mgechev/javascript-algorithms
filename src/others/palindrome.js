let number = parseInt(prompt("Enter a number"));
let num = number;
let reversed = 0;

while (num != 0) {
    let digit = num % 10;
    reversed = reversed * 10 + digit;
    num = Math.floor(num / 10);  
}
console.log(reversed === number ? "It is a palindrome" : "It is not a palindrome");
