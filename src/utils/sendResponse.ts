import { Request, Response } from "express";
import pool from "../db";

export const sendResponse = async (
    req: Request,
    res: Response,
    func: (req: Request) => Promise<{query: string, values?: any[]}>
) => {
    try {
        const data = await func(req);
        const result = data?.values ? await pool.query(data.query, data.values) : await pool.query(data.query);
        res.send({
            success: true,
            data: result?.rows || result,
        });
    } catch (error) {
        console.log(error);
        res.send({
            success: false,
            data: error,
        });
    }
};
