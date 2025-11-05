import app from "./app";
import pool from "./db";

const PORT = process.env.PORT || 5000;


const testConnection = async () => {
    try {
        const res = await pool.query("SELECT NOW()");
        console.log("Connected to Neon DB", res.rows)
    } catch (error) {
        console.log(error)
    }
};

app.listen(PORT, () => {
    testConnection();
});
