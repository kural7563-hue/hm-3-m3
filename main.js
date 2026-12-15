

let num = Number(prompt("Введите число от 1 до 10:"));

if (num < 1 || num > 10 || isNaN(num)) {
    alert("Ошибка! Введите число от 1 до 10.");
} else {

    let mode = Number(prompt(
        "Выберите режим:\n" +
        "1 — Обычная таблица\n" +
        "2 — Обратная таблица\n" +
        "3 — Только чётные множители\n" +
        "4 — Полная таблица"
    ));

    switch (mode) {

        case 1:
            
            for (let i = 1; i <= 10; i++) {
                console.log(`${num} x ${i} = ${num * i}`);
            }
            break;

        case 2:
          
            let i = 10;
            while (i >= 1) {
                console.log(`${num} x ${i} = ${num * i}`);
                i--;
            }
            break;

        case 3:
           
            for (let i = 1; i <= 10; i++) {
                if (i % 2 !== 0) {
                    continue;
                }
                console.log(`${num} x ${i} = ${num * i}`);
            }
            break;

        case 4:
           
            for (let i = 1; i <= num; i++) {
                for (let j = 1; j <= 10; j++) {
                    console.log(`${i} x ${j} = ${i * j}`);
                }
                console.log("----------");
            }
            break;

        default:
            alert("Ошибка! Такого режима нет.");
    }
}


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


