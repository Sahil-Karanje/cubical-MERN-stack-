import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import pool from "./config/DBconfig.js";
import UserRoutes from "./routes/userRoutes.js"
import ProductRoutes from "./routes/productRoutes.js"
import createTables from "./data/createUserTable.js";
import MessageRoutes from "./routes/messageRoutes.js"

//configuring environmental variables
dotenv.config();

const app = express();

//configuring json
app.use(express.json());

//configuring cors
app.use(cors());

//routes
app.use('/api/user',UserRoutes);
app.use('/api/product',ProductRoutes);
app.use('/api/message',MessageRoutes);

//static file
app.use("/uploads", express.static("uploads"));

const PORT = process.env.PORT;

//create tables
createTables();

app.listen(PORT,()=>{console.log(`server is running on http://localhost:${PORT}`)});