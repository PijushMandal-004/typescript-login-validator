import { loginData } from "./data.js";
import {
    validateUsername,
    validateEmail,
    validatePassword,
    validateLogin
} from "./validators/validator0.js"


// FOR SINGLE TEST DATA

// console.log("=============Login Validation============");
// console.log(`username:${validateUsername(loginData)}`);
// console.log(`Email:${validateEmail(loginData)}`);
// console.log(`Password : ${validatePassword(loginData)}`);
// console.log("-------------------------------------------");
// console.log(`Overall Result :${validateLogin(loginData)}`);
// console.log("===========================================");


// FOR MULTIPLE TEST DATA--DATA DRIVEN TESTING USING FOR LOOP

console.log("=========== Login Validation Report ============\n");

let userNumber = 1;
let passedTest = 0;
let failedTest = 0;
// let count: number = 0;

for (const user of loginData) {
    // console.log(`user${userNumber}`);
    // console.log("-----------------------------------------------");
    // console.log(`username :${validateUsername(user)}`);
    // console.log(`Email :${validateEmail(user)}`);
    // console.log(`Password :${validatePassword(user)}`);
    // console.log(`Overall :${validateLogin(user)}`);
    // console.log();

    const usernameResult = validateUsername(user);
    const emailResult = validateEmail(user);
    const passwordResult = validatePassword(user);
    const overallResult = validateLogin(user);

    console.log(`user ${userNumber}`);
    console.log("--------------------------------------------------");

    console.log(`username :${usernameResult.result}`);
    console.log((`message :${usernameResult.message}`));
    console.log(`email :${emailResult.result}`);
    console.log(`message:${emailResult.message}`);
    console.log(`password :${passwordResult.result}`);
    console.log(`message :${passwordResult.message}`);

    console.log(`overall :${overallResult}`);
    console.log();

    if (overallResult === "PASS") {
        passedTest++;
    }
    else {
        failedTest++;
    }










    userNumber++;
    // count += 1;
}
const totalTest = loginData.length;
const successRate = (passedTest / totalTest) * 100;

console.log("====================================================");



console.log("====================================================");
console.log();
console.log("             LOGIN VALIDATION SUMMARY");
console.log();
console.log("====================================================");


console.log(`Total Test :${totalTest}`);
console.log(`Passed     :${passedTest}`);
console.log(`Failed     :${failedTest}`);
console.log(`Success Rate:${successRate}`);

console.log("=====================================================");







