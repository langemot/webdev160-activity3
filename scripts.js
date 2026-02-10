// ============================================
// PART A: DOM SELECTION DEMONSTRATIONS
// ============================================

console.log("=== PART A: DOM Selection Demonstrations ===");

// Using getElementById()
const greetingMessage = document.getElementById('greeting-message');
const greetingImage = document.getElementById('greeting-image');
const output = document.getElementById('output');

console.log("Selected by ID - greeting-message:", greetingMessage);
console.log("Selected by ID - greeting-image:", greetingImage);
console.log("Selected by ID - output:", output);

// Using querySelector() - selects first match
const cardContainer = document.querySelector('.card-container');
const firstButton = document.querySelector('button');

console.log("Selected by class - card-container:", cardContainer);
console.log("Selected first button:", firstButton);

// Using querySelectorAll() - selects all matches
const allButtons = document.querySelectorAll('button');
const allControls = document.querySelectorAll('.controls');

console.log("Selected all buttons (count):", allButtons.length);
console.log("All buttons:", allButtons);
console.log("All controls sections:", allControls);

// ============================================
// PART B: Content Modification Demonstrations
// ============================================

console.log("\n=== PART B: Content Modification ===");

// Demonstrate textContent vs innerHTML
console.log("Initial greeting textContent:", greetingMessage.textContent);

// Using textContent (safe, displays as plain text)
greetingMessage.textContent = "Welcome to the Dynamic Greeting Card!";
console.log("After textContent update:", greetingMessage.textContent);

// Demonstrate innerHTML (can parse HTML)
setTimeout(() => {
    greetingMessage.innerHTML = "Welcome to the <em>Dynamic</em> Greeting Card!";
    console.log("After innerHTML update with HTML tags:", greetingMessage.innerHTML);
}, 2000);

// Safe content update example
function updateGreetingSafely(message) {
    greetingMessage.textContent = message;
    console.log("Greeting updated safely to:", message);
}

// ============================================
// PART C: Attribute Modification
// ============================================

console.log("\n=== PART C: Attribute Modification ===");

// Using getAttribute()
const currentSrc = greetingImage.getAttribute('src');
const currentAlt = greetingImage.getAttribute('alt');

console.log("Current image src:", currentSrc);
console.log("Current image alt:", currentAlt);

// Using setAttribute()
greetingImage.setAttribute('alt', 'Beautiful greeting card image');
greetingImage.setAttribute('title', 'Click buttons to change greeting!');

console.log("Updated alt attribute:", greetingImage.getAttribute('alt'));
console.log("Added title attribute:", greetingImage.getAttribute('title'));

// Demonstrate removeAttribute()
function logAttributes() {
    console.log("Image has title attribute:", greetingImage.hasAttribute('title'));
}

logAttributes();

// ============================================
// PART D: Dynamic Greeting Card Functions
// ============================================

console.log("\n=== PART D: Dynamic Greeting Card Functions ===");

// Greeting data arrays (NO EMOJIS)
const greetings = {
    birthday: [
        "Happy Birthday!",
        "Wishing you a wonderful birthday!",
        "Have an amazing birthday!"
    ],
    holiday: [
        "Happy Holidays!",
        "Season's Greetings!",
        "Warmest holiday wishes!"
    ],
    thankYou: [
        "Thank You So Much!",
        "Thanks for everything!",
        "You're appreciated!"
    ],
    congrats: [
        "Congratulations!",
        "Well done!",
        "You did it!"
    ]
};

// YOUR OWN IMAGES
// Put your image files in the "images" folder
// You can use .jpg, .jpeg, .png, or .gif files
const images = {
    birthday: [
        "images/birthday1.jpg",
        "images/birthday2.jpg",
        "images/birthday3.png"
    ],
    holiday: [
        "images/holiday1.jpg",
        "images/holiday2.jpg",
        "images/holiday3.jpg"
    ],
    thankYou: [
        "images/thankyou1.jpg",
        "images/thankyou2.jpeg",
        "images/thankyou3.jpg"
    ],
    congrats: [
        "images/congrats1.jpg",
        "images/congrats2.jpg",
        "images/congrats3.jpg"
    ]
};

// Function to change to Birthday greeting
function changeToBirthday() {
    const randomIndex = Math.floor(Math.random() * greetings.birthday.length);
    greetingMessage.textContent = greetings.birthday[randomIndex];
    greetingImage.setAttribute('src', images.birthday[randomIndex]);
    greetingImage.setAttribute('alt', 'Birthday celebration image');
    
    console.log("Changed to Birthday greeting:", greetings.birthday[randomIndex]);
    logChange("Birthday", greetings.birthday[randomIndex], images.birthday[randomIndex]);
}

// Function to change to Holiday greeting
function changeToHoliday() {
    const randomIndex = Math.floor(Math.random() * greetings.holiday.length);
    greetingMessage.textContent = greetings.holiday[randomIndex];
    greetingImage.setAttribute('src', images.holiday[randomIndex]);
    greetingImage.setAttribute('alt', 'Holiday celebration image');
    
    console.log("Changed to Holiday greeting:", greetings.holiday[randomIndex]);
    logChange("Holiday", greetings.holiday[randomIndex], images.holiday[randomIndex]);
}

// Function to change to Thank You greeting
function changeToThankYou() {
    const randomIndex = Math.floor(Math.random() * greetings.thankYou.length);
    greetingMessage.textContent = greetings.thankYou[randomIndex];
    greetingImage.setAttribute('src', images.thankYou[randomIndex]);
    greetingImage.setAttribute('alt', 'Thank you image');
    
    console.log("Changed to Thank You greeting:", greetings.thankYou[randomIndex]);
    logChange("Thank You", greetings.thankYou[randomIndex], images.thankYou[randomIndex]);
}

// Function to change to Congratulations greeting
function changeToCongrats() {
    const randomIndex = Math.floor(Math.random() * greetings.congrats.length);
    greetingMessage.textContent = greetings.congrats[randomIndex];
    greetingImage.setAttribute('src', images.congrats[randomIndex]);
    greetingImage.setAttribute('alt', 'Congratulations image');
    
    console.log("Changed to Congratulations greeting:", greetings.congrats[randomIndex]);
    logChange("Congratulations", greetings.congrats[randomIndex], images.congrats[randomIndex]);
}

// Random greeting function
function randomGreeting() {
    const categories = ['birthday', 'holiday', 'thankYou', 'congrats'];
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    
    console.log("Random category selected:", randomCategory);
    
    switch(randomCategory) {
        case 'birthday':
            changeToBirthday();
            break;
        case 'holiday':
            changeToHoliday();
            break;
        case 'thankYou':
            changeToThankYou();
            break;
        case 'congrats':
            changeToCongrats();
            break;
    }
}

// ============================================
// PART E: Interactive Features
// ============================================

console.log("\n=== PART E: Interactive Features ===");

// Personalize card function
function personalizeCard() {
    const userName = prompt("Enter your name to personalize the card:");
    
    if (userName && userName.trim() !== "") {
        const personalizedMessage = `Special Message for ${userName}!`;
        greetingMessage.textContent = personalizedMessage;
        greetingImage.setAttribute('src', 'images/default.jpg');
        greetingImage.setAttribute('alt', `Personalized card for ${userName}`);
        
        console.log("Card personalized for:", userName);
        logChange("Personalized", personalizedMessage, 'images/default.jpg');
    } else {
        console.log("Personalization cancelled - no name entered");
        alert("Personalization cancelled. Please enter a name to personalize the card.");
    }
}

// Logging function to track all changes
function logChange(category, message, imageSrc) {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = `[${timestamp}] Category: ${category} | Message: "${message}" | Image: ${imageSrc}`;
    
    console.log("Change logged:", logEntry);
    
    // Update output div with latest change
    const outputDiv = document.getElementById('output');
    const newLog = document.createElement('div');
    newLog.textContent = logEntry;
    newLog.style.marginBottom = '10px';
    newLog.style.padding = '10px';
    newLog.style.background = '#f0f0f0';
    newLog.style.borderRadius = '5px';
    
    outputDiv.insertBefore(newLog, outputDiv.firstChild);
    
    // Keep only last 5 logs
    while (outputDiv.children.length > 5) {
        outputDiv.removeChild(outputDiv.lastChild);
    }
}

// ============================================
// INITIALIZATION
// ============================================

console.log("\n=== Initialization Complete ===");
console.log("All functions loaded and ready!");
console.log("Try clicking the buttons to see the greeting card change!");

// Set initial greeting
setTimeout(() => {
    greetingMessage.textContent = "Click a button to start!";
    console.log("Initial message set");
}, 3000);