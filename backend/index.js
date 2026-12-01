import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";

import userRouter from "./routes/user.route.js";
import applicationRouter from "./routes/application.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(cors({
    origin : process.env.CLIENT_URL
}))
app.get("/",(req,res)=>{
    res.status(200).json({
        message : "Backend Working Properly"
    })
})
app.use("/api/auth",userRouter);
app.use("/api/application",applicationRouter);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`server is up and running at http://localhost:${PORT}`);
    })
});