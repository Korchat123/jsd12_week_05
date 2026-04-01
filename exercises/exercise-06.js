// Exercise 6
// ----------
// GOAL: Set buttonLabel to "Out of Stock" when stock is 0,
//       and "Add to Cart" when stock is greater than 0.
// The ternary is syntactically correct but the logic is wrong.
// Find and fix the bug.

// const stock = 0;

// const buttonLabel = stock > 0 ? "Out of Stock" : "Add to Cart";
// console.log(buttonLabel);

// Fix: condition บอกว่า ถ้าstock มากว่า0 เป็น out of strock แก้เป็น === หริอเป็น <= ก็ได้แต่ไม่ถูกซักทีเดียวครับ

const stock = 0;

const buttonLabel = stock === 0 ? "Out of Stock" : "Add to Cart";
console.log(buttonLabel);