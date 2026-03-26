const increaseButtonE1 = document.querySelector(".counter_button--increase");
const decreaseButtonE1 = document.querySelector(".counter_button--decrease");
const counterValueE1 = document.querySelector(".counter_value");
const resetButtonE1 = document.querySelector(".counter_reset-button");

// Reset
resetButtonE1.addEventListener("click", function () {
    counterValueE1.textContent = 0;
});

// Decrease
decreaseButtonE1.addEventListener("click", function () {
    let currentValue = +counterValueE1.textContent;

    let newValue = currentValue - 1;

    if (newValue < 0) {
        newValue = 0;
    }

    counterValueE1.textContent = newValue;
});

// Increase (max 5)
increaseButtonE1.addEventListener("click", function () {
    let currentValue = +counterValueE1.textContent;

    let newValue = currentValue + 1;

    if (newValue > 5) {
        newValue = 5; 
    }

    counterValueE1.textContent = newValue;
});