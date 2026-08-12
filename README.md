# TypeScript Login Validator

A small data-driven login validation project built with TypeScript.

This project was created as part of my QA Automation learning journey to practice TypeScript fundamentals, test data handling, validation logic, and basic test reporting.

## Features

- Username validation
- Email validation
- Password validation
- Positive and negative test cases
- TypeScript interfaces
- TypeScript enums
- Type-safe test data
- JSON-based test data
- Data-driven validation
- Expected vs actual result comparison
- Test execution summary
- Success rate calculation
- Modular TypeScript structure

## Technologies

- TypeScript
- Node.js
- JSON
- Git
- GitHub

## Project Structure

```text
typescript-login-validator/
│
├── src/
│   ├── data/
│   │   └── users.json
│   │
│   ├── models/
│   │   └── login.ts
│   │
│   ├── validators/
│   │   └── validator.ts
│   │
│   ├── data.ts
│   └── index.ts
│
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── tsconfig.json


## Validation Rules:-

   1.Username:-Required,
            Minimum 3 characters
   2.Email:-Required,
          Must contain (@)
          Must contain (.)
   3.Password:-Required,
          Minimum 8 characters


Test Data :-
Test data is maintained in:- " src/data/users.json"

Each test case contains:

{
    username: string;
    email: string;
    password: string;

}



****Installation Process****
1.clone the repository:

  >>git clone <repository-url>

2. Move into the Project:

  >>cd typescript-login-validator

3. install dependencies:
  >>npm install

4.Run the Project

 >>npm run build

run the compiled javascript:
 >>npm start




 OUTPUT IS:-
  

=========== Login Validation Report ============
   user 8
--------------------------------------------------
username :FAIL
message :username must be at least 3 character
email :FAIL
message:email must contain @
password :FAIL
message :password must be at least 8 character
overall :FAIL

====================================================
====================================================

             LOGIN VALIDATION SUMMARY

====================================================
Total Test :8
Passed     :2
Failed     :6
Success Rate:25
=====================================================