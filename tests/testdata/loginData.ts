import dotenv from "dotenv";
dotenv.config();
export const loginData = {
            email: process.env.EMAIL,
            password: process.env.PASSWORD
}