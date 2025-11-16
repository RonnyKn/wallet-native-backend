import dotenv from 'dotenv';
import express from 'express';
import { sql } from './config/db.js';
dotenv.config();

const app = express();
const port = process.env.PORT;

async function initDB() {
    try {
        await sql`
            CREATE TABLE IF NOT EXISTS transactions (
                id SERIAL PRIMARY KEY,
                user_id VARCHAR(255) NOT NULL,
                title VARCHAR(255) NOT NULL,
                amount DECIMAL(10,2) NOT NULL,
                category VARCHAR(255) NOT NULL,
                created_at DATE NOT NULL DEFAULT CURRENT_DATE

        )`
        console.log("Database initialize successfully");
        
    } catch (error) {
        console.log("error initializing database",error);
        process.exit(1);//1 means error, 0 means success
    }
    
}

app.use(express.json());

// app.listen(port,()=>{
//     console.log(`Server is running on port ${port}`);
// });

initDB().then(()=>{
    app.listen(port,()=>{
        console.log(`Server is running on port ${port}`);
    });
});
