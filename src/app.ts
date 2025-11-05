import express, { Application, Request, Response } from "express";
import { createColumn, createManyUsers, createUser, createUserTable, getUsers } from "./user/users";
import { sendResponse } from "./utils/sendResponse";

const app: Application = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
    res.send("Hello TypeScript with Node.js!");
});
app.post("/create-user-table", async (req: Request, res: Response) => {
    await sendResponse(req, res, createUserTable)
});
app.post("/create-user-table-column", async (req: Request, res: Response) => {
    await sendResponse(req, res, createColumn)
});

app.post("/create-user", async (req: Request, res: Response) => {
    await sendResponse(req, res, createUser)
});
app.post("/create-user-many", async (req: Request, res: Response) => {
    await sendResponse(req, res, createManyUsers)
});
app.get("/get-user", async (req: Request, res: Response) => {
    await sendResponse(req, res, getUsers)
});

export default app;
