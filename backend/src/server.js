import express from "express";
import dotenv from "dotenv";
import cors from "cors"

import notesRoutes from "./routes/notesRoutes.js";
import {connectDB} from "../config/db.js";
import rateLimiter from "../middleware/ratelimiter.js";

dotenv.config();


const app = express();

app.use(cors({
    origin:"http://localhost:5173" ,
}));

app.use(express.json());

app.use(rateLimiter);



app.use("/api/notes" ,notesRoutes);


connectDB().then(()=>{
    app.listen(5001, () =>{console.log("Server is started on PORT: 5001")});
});




