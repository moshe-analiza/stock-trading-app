import { filterStocksByPrice, OperateOnStock, searchStock } from "./utils/stock.js";
import { showMenu, getInput, printAll, getIntChoice } from "./ui.js";


function menu() {
    let userChoice = "";
    let userInput = "";
    let result;
    while (userChoice !== "4") {
        showMenu();
        userChoice = getInput();
        switch (userChoice) {
            case "1":
                userInput = getInput("Enter your val to search by (id / name): ");
                result = searchStock(userInput);
                printAll({ res: result });
                break;
            case "2":
                const givenPrice = getIntChoice("Enter your price to sort by: ");
                const above = getInput("Above? (Y / N): ");
                if (above.toLowerCase() !== "y" && above.toLowerCase() !== "n") {
                    console.log("Wrong input!");
                    break;
                }
                result = filterStocksByPrice(givenPrice, above === "y" ? true : false);
                printAll(result);
                break;
            case "3":
                userInput = getInput("Enter oprate (buy / sell): ");
                const identifier = getInput("Enter your val to search by (id / name): ");
                OperateOnStock(userInput, identifier)
                break;
            case "4":
                break;
            default:
                console.log("Wrong choice!");
        }
    }
}

menu();