import express, {Request, Response} from 'express';
import {config} from 'dotenv'
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import db from '../config/db.js'

export const registerPage = async (req: Request, res: Response) => {
    try {
        res.render('register', {
            title: "Create User",
            error: "",
        });
    } catch (error) {
        console.log("Error", error);
    }
}

export const register = async (req:Request, res:Response) => {
   try {
        const {username, email, password} = req.body;
        if(!username || !email || !password) {
            res.status(400).render('register', {
                title: "Create USer",
                error: "All fields are required",
            });
            return;
        }
        const hashpassword = await bcrypt.hash(password, 8);
        const query = 'INSERT INTO users (username, email, user_password) VALUES (?, ?, ?)';
        await db.query(query, [username, email, hashpassword]);
        res.status(201).redirect('/user/login')

   } catch(error : any) {

        const isDuplicate = error.code === 'ER_DUP_ENTRY';
        res.status(isDuplicate ? 409 : 500).render('register', {
            title: "Create User",
            error: isDuplicate ? "Email already exits" : "Failed to create a user",
        });
        console.log("Error while Register", error);
   }
}

export const loginPage = async (req: Request, res: Response) => {
    try {
        res.render('login', {
            title: "Login User",
            error: "",
        });
    } catch (error) {
        console.log("Error", error);
    }
}

export const login = async(req:Request, res:Response) => {
    try {
        const {email, password} = req.body;
        if(!email || !password) {
            res.status(400).render('login', {
                title: "Login User",
                error: "All fields are required",
            })
        }

        const query = 'SELECT * FROM users WHERE email = ?';
        const [rows] : any = await db.query(query, [email]);
        const user = rows[0];
        const isMatch = bcrypt.compare(password, user.user_password);
        if(!isMatch) {
            res.status(400).json({message:"Invalid Credentials"})
        }
        const token = jwt.sign (
            {id: user.id, email: user.email},
            process.env.JWT_SECRET || 'any',
            {expiresIn: '1h'}
        );

        res.status(200).cookie("token", token, {httpOnly:true}).redirect("/user/home");

    } catch (error) {
        console.log("error while login", error);
    }
}

export const homePage = (req: Request, res:Response) => {
    res.render("home")
}