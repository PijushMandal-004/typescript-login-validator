import { type Login } from "../models/login.js";
import { Result } from "../models/login.js";
import { type validationResult } from "../models/login.js";


export function validateUsername(login: Login): validationResult {
    const username = login.username.trim();
    if (username.length === 0) {
        return {
            result: Result.FAIL,
            message: "username is required"
        };
    }
    if (username.length < 3) {
        return {
            result: Result.FAIL,
            message: "username must be at least 3 character"
        };
    }
    return {
        result: Result.PASS,
        message: "username is valid"
    };
};



export function validateEmail(login: Login): validationResult {

    const email = login.email.trim();
    if (email.length === 0) {
        return {
            result: Result.FAIL,
            message: "email is required"
        };
    }
    if (!email.includes("@")) {
        return {
            result: Result.FAIL,
            message: "email must contain @"
        };
    }
    if (!email.includes(".")) {
        return {
            result: Result.FAIL,
            message: "email must contain ."
        };
    }
    return {
        result: Result.PASS,
        message: "email is valid"
    };
}



export function validatePassword(login: Login): validationResult {
    const password = login.password.trim()

    if (password.length < 8) {
        return {
            result: Result.FAIL,
            message: "password must be at least 8 character"
        };
    }
    if (password.length === 0) {
        return {
            result: Result.FAIL,
            message: "password must be at least 8 character"
        };
    }
    return {
        result: Result.PASS,
        message: "password is valid"
    };
}


export function validateLogin(login: Login): Result {
    const usernameResult = validateUsername(login);
    const emailResult = validateEmail(login);
    const passwordResult = validatePassword(login);


    if (
        usernameResult.result === Result.PASS &&
        emailResult.result === Result.PASS &&
        passwordResult.result === Result.PASS
    ) {
        return Result.PASS;
    }
    return Result.FAIL
}