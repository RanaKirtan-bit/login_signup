import express, { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken';
import {config} from 'dotenv';

config();

export const validateLogin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies.token;

    if (!token) return res.status(401).send("Token required");

    const decode = jwt.verify(token, process.env.JWT_SECRET || '', (err : any, user : any) => {
        if(err) {
            console.log("Error while verify token");
        }
        
    })
    
    next();
    
  } catch (error) {
    console.log(error);
  }
};
