import mysql from 'mysql2/promise'
import {config} from 'dotenv'

config();

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'anypassword',
    database:process.env.DATABASE || 'anyDB'
});

export default pool;