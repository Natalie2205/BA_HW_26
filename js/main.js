"use strict";

/*Запитай у користувача його вік і визначи, ким він є: дитиною(0 - 11), підлітком(12 - 17), дорослим(18_59)
 або пенсіонером(60 ...), передбач можливість введення невірних даних.*/

let userAge = +prompt("Введіть свій вік");
if (userAge > 0 && userAge <= 11) {
  console.log("Дитина");
} else if (userAge >= 12 && userAge <= 17) {
  console.log("Підліток");
} else if (userAge >= 18 && userAge <= 59) {
  console.log("Дорослий");
} else if (userAge >= 60) {
  console.log("Пенсіонер");
} else {
  console.log("Невірно вказаний вік");
};

// Запитай у користувача число від 0 до 9 і виведи йому спецсимвол, який розташований на цій клавіші (1 !, 2 @, 3 # і т. д).

let number = +prompt("Введіть число від 0 до 9");
if (number === 0) {
  alert(")");
} else if (number === 1) {
  alert("!");
} else if (number === 2) {
  alert("@");
} else if (number === 3) {
  alert("#");
} else if (number === 4) {
  alert("$");
} else if (number === 5) {
  alert("%");
} else if (number === 6) {
  alert("^");
} else if (number === 7) {
  alert("&");
} else if (number === 8) {
  alert("*");
} else if (number === 9) {
  alert("(");
} else {
  alert("Невірно вказане число");
};

// Підрахуй суму всіх чисел в заданому користувачем діапазоні.

let firstNumber = +prompt("Введи початкове число");
let lastNumber = +prompt("Введи кінцеве число");
let sum = 0;
for (let i = firstNumber; i <= lastNumber; i++) {
  sum += i;
};
alert("Сумма діапазону чисел складає " + sum);
console.log(sum);


// Запитай у користувача 2 числа і знайди найбільший спільний дільник.

let numb_1 = +prompt("Введи перше число");
let numb_2 = +prompt("Введи друге число");

function getGCD(n1, n2) {
    n1 = Math.abs(n1);
    n2 = Math.abs(n2);
    
    while (n2) {
        let temp = n2;
        n2 = n1 % n2;
        n1 = temp;
    }
    return n1;
}

if (isNaN(numb_1) || isNaN(numb_2)) {
  alert("Будь ласка, введіть коректні числа.");
} else {
  let result = getGCD(numb_1, numb_2);
  alert(`Найбільший спільний дільник чисел ${numb_1} та ${numb_2} дорівнює: ${result}`);
  console.log(`НСД: ${result}`);
};


// Запитай у користувача число і виведи всі дільники цього числа.

let someNumb = +prompt("Введи число");
for (let i = 1; i <= someNumb; i++) {
  if (someNumb % i === 0) {
    console.log(i);
  }
};

// Запитай у користувача п’ятирозрядне число і визначи, чи є воно паліндромом.

let number_5 = prompt("Введіть п’ятизначне число:");
if (number_5[0] === number_5[4] && number_5[1] === number_5[3]) {
  alert(number_5 + " — це паліндром.");
} else {
  alert(number_5 + " — це не паліндром.");
};


/*Запитай у користувача суму покупки і виведи суму до оплати зі знижкою:
від 200 до 300 - знижка буде 3%; 
від 300 до 500 - 5%;
від 500 і вище - 7%.*/

let totalPrice = +prompt("Введи суму покупки");
let priceToPay
if (totalPrice >= 200 && totalPrice < 300) {
   priceToPay = totalPrice * 0.97;
  alert("Суиа до оплати становить " + priceToPay);
} else if (totalPrice >= 300 && totalPrice < 500) {
   priceToPay = totalPrice * 0.95;
  alert("Суиа до оплати становить " + priceToPay);
} else if (totalPrice >= 500) {
   priceToPay = totalPrice * 0.93;
  alert("Суиа до оплати становить " + priceToPay);
};

/*Запитай у користувача 10 чисел і порахуй, скільки він ввів додатніх, від’ємних і нулів.
При цьому також порахуй, скільки з них парних і непарних.Виведи статистику на екран.
Враховуй, що достатньо однієї змінної(не 10) для введення чисел користувачем.*/

let positive = 0;
let negative = 0;
let zero = 0;
let even = 0;
let odd = 0;

for (let i = 0; i < 10; i++) {
  let num_10 = +prompt(`Введіть число ${i + 1} з 10:`);

  if (num_10 > 0) {
    positive++;
  }
  else if (num_10 < 0) {
    negative++;
  }
  else { zero++; }

  if (num_10 % 2 === 0) {
    even++;
  }
  else { odd++; }
};

alert(`Статистика:
Додатніх: ${positive}
Від’ємних: ${negative}
Нулів: ${zero}
Парних: ${even}
Непарних: ${odd}`);

/*Зацикли відображення днів тижня таким чином: «День тижня.
Хочеш побачити наступний день ? » і так до тих пір, поки користувач натискає OK.*/



