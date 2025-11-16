import {neon} from '@neondatabase/serverless';
import dotenv from 'dotenv';

dotenv.config();

// create db connection
export const sql = neon(process.env.DATABASE_URL);
