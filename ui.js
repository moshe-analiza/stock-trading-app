import { question, questionInt } from "readline-sync";

function showMenu() {
    const menu =
        `
1. Search a stock by name or id
2. Show all stocks above or below a given price
3. Buy or sell a stock
4. Exit
    `
    console.log(menu);
}

function getInput(msg = "Enter your input: ") {
    return question(msg).trim();
}

function getIntChoice(msg = "Enter your input. only numbers: ") {
    return questionInt(msg);
}

function printAll(data) {
    console.log(JSON.stringify(data, null, 2));
}

export {
    showMenu,
    getInput,
    getIntChoice,
    printAll
}