// import pool from '../config/db.js';
// import {User} from '../types/user.types.js'
// import { ResultSetHeader, RowDataPacket } from 'mysql2';

// export const UserModel = {
//     async create (data:User): Promise <number> {
//         const [result] = await pool.query<ResultSetHeader>(
//             'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
//             [data.name]
//         )
//     }
// } 