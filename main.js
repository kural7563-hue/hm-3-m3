

let user = Number(prompt("Выберите: 0 - камень, 1 - ножницы, 2 - бумага"));

let computer = Math.floor(Math.random() * 3);

alert("Компьютер выбрал: " + computer);

if (user === computer) {
    alert("Ничья!");
} else if (
    (user === 0 && computer === 1) ||
    (user === 1 && computer === 2) ||
    (user === 2 && computer === 0)
) {
    alert("Ты победил!");
} else {
    alert("Компьютер победил!");
}

// let age = Number(prompt("Сколько вам лет?"));
// let permission = confirm("Есть ли разрешение родителей?");

// let result = age >= 18 || (age >= 16 && permission)
//     ? "Проходи"
//     : "Не пускаем";

// alert(result);

// let number = Number(prompt("Введите число:"));

// let result = number > 100
//     ? "Число больше 100"
//     : "Число 100 и меньше";

// alert(result);

// let rub = Number(prompt("Введите сумму в рублях:"));
// let currency = prompt("Введите валюту (usd, eur, kzt):");

// switch (currency.toLowerCase()) {
//     case "usd":
//         alert(rub / 80 + " USD");
//         break;

//     case "eur":
//         alert(rub / 90 + " EUR");
//         break;

//     case "kzt":
//         alert(rub * 6 + " KZT");
//         break;

//     default:
//         alert("Неверная валюта");
// }

// let month = prompt("Введите месяц:");

// switch (month.toLowerCase()) {
//     case "декабрь":
//     case "январь":
//     case "февраль":
//         alert("Зима");
//         break;

//     case "март":
//     case "апрель":
//     case "май":
//         alert("Весна");
//         break;

//     case "июнь":
//     case "июль":
//     case "август":
//         alert("Лето");
//         break;

//     case "сентябрь":
//     case "октябрь":
//     case "ноябрь":
//         alert("Осень");
//         break;

//     default:
//         alert("Такого месяца нет");
// }