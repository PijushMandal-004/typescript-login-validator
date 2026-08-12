import { type Login } from "./models/login.js";
import users from "./Testdata/users.json" with {type: "json"};


export const loginData: Login[] = users;

// export const loginData: Login[] = [
//     {
//         username: "pj",
//         email: "example@look.com",
//         password: "password123"
//     },
//     {
//         username: "pijush mandal",
//         email: "user@example.com",
//         password: "Pijush12345@"
//     },
//     {
//         username: "pj",
//         email: "invalidemail.com",
//         password: "invalid"
//     },
//     {
//         username: "alice",
//         email: "aliceexample.com",
//         password: "Password123"
//     },
//     {
//         username: "robert",
//         email: "robert@example.com",
//         password: "12345"
//     },
//     {
//         username: "",
//         email: "",
//         password: ""
//     }

// ];
