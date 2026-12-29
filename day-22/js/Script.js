// DAY 22: LOOPS AND ARRAYS

// ===================================
// 1. CREATE AN ARRAY OF FIVE HOBBIES
// ===================================

console.log("===== MY HOBBIES =====");

const hobbies = [
    "Coding",
    "Reading",
    "Football",
    "Music",
    "Travelling"
];

console.log("My hobbies:", hobbies);

// Print the first hobby
console.log("First hobby:", hobbies[0]);

// Count the number of hobbies
console.log("Number of hobbies:", hobbies.length);


// ===================================
// 2. MODIFY THE ARRAY
// ===================================

console.log("===== MODIFYING MY HOBBIES =====");

// Add a new hobby
hobbies.push("Photography");

console.log("After adding:", hobbies);

// Remove the last hobby
hobbies.pop();

console.log("After removing:", hobbies);

// Change an item using its index
hobbies[1] = "Swimming";

console.log("After changing an item:", hobbies);


// ===================================
// 3. FOR LOOP: PRINT NUMBERS 1 TO 10
// ===================================

console.log("===== NUMBERS 1 TO 10 =====");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// ===================================
// 4. MULTIPLICATION TABLE
// ===================================

console.log("===== MULTIPLICATION TABLE =====");

const number = 7;

for (let i = 1; i <= 12; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}


// ===================================
// 5. FOR...OF LOOP: PRINT EVERY HOBBY
// ===================================

console.log("===== MY HOBBIES LIST =====");

for (const hobby of hobbies) {
    console.log("I enjoy " + hobby);
}


// ===================================
// 6. WHILE LOOP: COUNTDOWN
// ===================================

console.log("===== COUNTDOWN =====");

let countdown = 5;

while (countdown > 0) {
    console.log(countdown);
    countdown--;
}

console.log("Go!");


// ===================================
// 7. ADD NUMBERS IN AN ARRAY
// ===================================

console.log("===== ADDING NUMBERS =====");

const numbers = [10, 20, 30, 40, 50];

let total = 0;

for (const num of numbers) {
    total += num;
}

console.log("Numbers:", numbers);
console.log("Total:", total);


// ===================================
// 8. DISPLAY SUCCESS MESSAGE
// ===================================

document.getElementById("status").textContent =
    "Day 22 JavaScript exercises completed successfully!";

console.log("Day 22 task completed!");