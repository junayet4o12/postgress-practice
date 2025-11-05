import { Request } from "express";
import pool from "../db";

export const createUserTable = async (req: Request) => {
    const query = /* sql */ `
    CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        age INT
    );
    `;

    return { query }
};


export const createColumn = async (req: Request) => {
    const query = /* sql */ `
       ALTER TABLE users
       ADD COLUMN gender VARCHAR(6) NOT NULL CHECK (gender IN ('male', 'female'))
    `;
    return { query }
}


export const createUser = async (req: Request) => {
    const { name, email, age } = req.body;
    const query = /* sql */ `
    INSERT INTO users (name, email, age)
    VALUES ($1, $2, $3)
    RETURNING *;
    `;
    const values = [name, email, age]
    return { query, values }
};
export const createManyUsers = async (req: Request) => {
    const users = req.body;

    if (!Array.isArray(users) || users.length === 0) {
        throw new Error("Users Array is required")
    };
    const values: any[] = [];
    const placeholders: string[] = [];

    users.forEach((user, index) => {
        const { name, email, age } = user;

        if (!name || !email || !age) {
            throw new Error(`User at index ${index} is missing fields`);
        }
        values.push(name, email, age);
        const start = index * 3 + 1;
        placeholders.push(`($${start}, $${start + 1}, $${start + 2})`)
    })

    const query = /* sql */ `
    INSERT INTO users (name, email, age)
    VALUES ${placeholders.join(", ")}
    RETURNING *;
    `;
    return { query, values }
};

export const getUsers = async (req: Request) => {
    const searchQuery = req.query;
    const fields = ((searchQuery?.fields || '') as string).split(',').join(', ') || '*';
    const query = /* sql */ `
  SELECT ${fields} FROM users;
  `;
    return { query }

};