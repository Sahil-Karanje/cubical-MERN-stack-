import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDb from "./config/DBconfig.js"
import UserRoutes from "./routes/UserRoutes.js"
import MessageRoutes from "./routes/MessageRoutes.js"

//env configuration
dotenv.config();

//database configuration
connectDb();

const app = express();

//cors configuration
app.use(
    cors({
        origin:"http://localhost:5173",
        credentials:true,
        methods:["GET", "POST", "PUT", "DELETE"],
    })
)

//json configurtion
app.use(express.json());

//routes
app.use('/user',UserRoutes);
app.use('/message',MessageRoutes);

const PORT = process.env.PORT;

app.listen(PORT, ()=>{console.log(`Server is running on http://localhost:${PORT}`)})