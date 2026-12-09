
const prompt = require("prompt-sync")();

let balance = 10000;
let choice;

do {
    console.log("\n----- ATM MENU -----");
    console.log("1. Check Balance");
    console.log("2. Deposit Money");
    console.log("3. Withdraw Money");
    console.log("4. Exit");

    choice = Number(prompt("Enter your choice: "));

    switch (choice) {
        case 1:
            console.log("Available Balance: Rs." + balance);
            break;

        case 2:
            let deposit = Number(prompt("Enter deposit amount: "));

            if (deposit > 0) {
                balance = balance + deposit;
                console.log("Deposit successful!");
                console.log("Updated Balance: Rs." + balance);
            }
            else {
                console.log("Invalid deposit amount!");
            }
            break;

        case 3:
            let withdraw = Number(prompt("Enter withdrawal amount: "));

            if (withdraw <= 0) {
                console.log("Invalid withdrawal amount!");
            }
            else if (withdraw > balance) {
                console.log("Insufficient balance!");
            }
            else if (withdraw % 100 !== 0) {
                console.log("Amount must be a multiple of 100!");
            }
            else {
                balance = balance - withdraw;
                console.log("Withdrawal successful!");
                console.log("Remaining Balance: Rs." + balance);
            }
            break;

        case 4:
            console.log("Thank you for using ATM!");
            break;

        default:
            console.log("Invalid choice!");
    }

} while (choice !== 4);
