// 1
let start = parseInt(prompt("Введіть початкове число:"));
let end = parseInt(prompt("Введіть кінцеве число:"));
let product = 1;

for (let i = start; i <= end; i++) {
    product *= i;
}

console.log("Добуток чисел у діапазоні від " + start + " до " + end + " дорівнює " + product);

// 2
let num1 = parseInt(prompt("Введіть перше натуральне число:"));
let num2 = parseInt(prompt("Введіть друге натуральне число:"));

function findGCD(num1, num2) {
    while (num2 !== 0) {
        let temp = num2;
        num2 = num1 % num2;
        num1 = temp;
    }
    return num1;
}

let gcd = findGCD(num1, num2);
let lcm = (num1 * num2) / gcd;
console.log("Найменше спільне кратне (НСК) для " + num1 + " і " + num2 + " дорівнює " + lcm);

// 3
let num = parseInt(prompt("Введіть число:"));

if (num === 0) {
    console.log("Число не може бути 0.");
} else {
    for (let i = 1; i <= 100; i++) {
        if (i % num === 0) {
            console.log(i);
        }
    }
}

// 4
let number = parseInt(prompt("Введіть число:"));
let sumOfDigits = 0;
number = Math.abs(number);

while (number > 0) {
    sumOfDigits += number % 10;
    number = Math.floor(number / 10);
}

console.log("Сума всіх цифр числа дорівнює " + sumOfDigits);

// 5
let positiveCount = 0;
let negativeCount = 0;
let zeroCount = 0;
let divisibleBy3Count = 0;
let divisibleBy5Count = 0;

for (let i = 0; i < 15; i++) {
    let userInput = parseInt(prompt("Введіть число:"));
    
    if (userInput > 0) {
        positiveCount++;
    } else if (userInput < 0) {
        negativeCount++;
    } else {
        zeroCount++;
    }

    if (userInput % 3 === 0) {
        divisibleBy3Count++;
    }

    if (userInput % 5 === 0) {
        divisibleBy5Count++;
    }
}

console.log("Додатних:", positiveCount);
console.log("Від'ємних:", negativeCount);
console.log("Нулів:", zeroCount);
console.log("Кратних 3:", divisibleBy3Count);
console.log("Кратних 5:", divisibleBy5Count);

// 6
let continueConversion = true;

while (continueConversion) {
    let temperature = parseFloat(prompt("Введіть температуру:"));
    let conversionType = prompt("Виберіть напрямок переведення (C для °C → °F, F для °F → °C):").toUpperCase();
    let convertedTemperature;
    if (conversionType === "C") {
        convertedTemperature = (temperature * 9/5) + 32;
        console.log(temperature + "°C дорівнює " + convertedTemperature.toFixed(2) + "°F");
    } else if (conversionType === "F") {
        convertedTemperature = (temperature - 32) * 5/9;
        console.log(temperature + "°F дорівнює " + convertedTemperature.toFixed(2) + "°C");
    } else {
        console.log("Невірний вибір напрямку переведення.");
    }

    continueConversion = confirm("Бажаєте виконати ще одне переведення?");
}