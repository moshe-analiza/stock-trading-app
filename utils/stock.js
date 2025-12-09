import { stockMarket as DB } from "../DB/db.js";
import { getIntChoice } from "../ui.js";

function searchStock(identifier) { // input: name / id => result with this filter
    return DB.stocks.find((item) => item.id === identifier || item.name === identifier);
}

function searchStockByCategory(category) {
    return DB.stocks.filter(item => item.category === category);
}
function searchWithoutCategory(category) {
    return DB.stocks.filter(item => item.category !== category);
}

function filterStocksByPrice(givenPrice, above) { // above the given price, if above is true  / below the given price, if above is false
    return DB.stocks.filter(item => {
        if (above) return item.currentPrice > givenPrice;
        return item.currentPrice < givenPrice;
    })
}

function OperateOnStock(operation, identifier) { // operation must be “buy” or “sell”  
    if (operation !== "buy" && operation !== "sell" || typeof identifier !== "string") return;
    const currCompany = searchStock(identifier);
    if (!currCompany) {
        console.log(`${identifier} not found!`);
        return;
    }
    let countChoice = 0;
    while (countChoice < 1) {
        countChoice = getIntChoice("Enter your count you want to " + operation + ": ");
    }
    if (operation === "buy" && currCompany.availableStocks < countChoice) {
        console.log("There is not enogth count this count on company:", identifier);
        return;
    }
    const currCategory = searchStockByCategory(currCompany?.category);
    const restCategory = searchWithoutCategory(currCompany.category);
    if (operation === "buy") {
        currCompany.availableStocks -= countChoice;
        currCategory.forEach(company => {
            company.previousPrices.push(company.currentPrice);
            if (company.id === identifier || company.name === identifier) {
                company.currentPrice += (company.currentPrice / 100) * 5;
            } else {
                company.currentPrice += company.currentPrice / 100;
            }
        })
        restCategory.forEach(company => {
            company.previousPrices.push(company.currentPrice);
            company.currentPrice -= (company.currentPrice / 100) * 0.8;
        })
    } else {
        currCompany.availableStocks += countChoice;
        currCategory.forEach(company => {
            if (company.id === identifier || company.name === identifier) {
                company.currentPrice -= (company.currentPrice / 100) * 5;
            } else {
                company.currentPrice -= company.currentPrice / 100;
            }
        })
        restCategory.forEach(company => {
            company.previousPrices.push(company.currentPrice);
            company.currentPrice += (company.currentPrice / 100) * 0.8;
        })
    }
    console.log(`Your operation '${operation}' is succefully.`);
}

export {
    OperateOnStock,
    searchStock,
    filterStocksByPrice
}