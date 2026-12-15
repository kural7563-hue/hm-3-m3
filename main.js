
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
            // Обычная таблица (for)
            for (let i = 1; i <= 10; i++) {
                console.log(`${num} x ${i} = ${num * i}`);
            }
            break;

        case 2:
            // Обратная таблица (while)
            let i = 10;
            while (i >= 1) {
                console.log(`${num} x ${i} = ${num * i}`);
                i--;
            }
            break;

        case 3:
            // Только чётные множители (for и continue)
            for (let i = 1; i <= 10; i++) {
                if (i % 2 !== 0) {
                    continue;
                }
                console.log(`${num} x ${i} = ${num * i}`);
            }
            break;

        case 4:
            // Полная таблица (вложенные for)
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
