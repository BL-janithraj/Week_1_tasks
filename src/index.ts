import "reflect-metadata";
import  express  from "express";
import { AppDataSource } from "./database";
import userRouter from "./Routers/UserRouter"; 
const port = 5000
const app = express();
app.use(express.json());
app.use("/api", userRouter);
AppDataSource.initialize().then(() => { console.log("Database connected Succesfully");
app.listen(port, () => console.log(`server connnected successfully on ${port}`))}).catch(() => console.log("Database not connected"));