import express, {Request, Response} from "express";
import cors from "cors";
import { clientAPI } from "./config";

import authRoutes from "./routes/auth.route";
import ipRoutes from "./routes/ip.route";


const app = express();


app.use(cors({
    origin: clientAPI
}))

app.use(express.json());

app.get("/", (req: Request, res: Response)=> {
    res.send("Server is running fine");
})

app.use("/api", authRoutes );
app.use("/api", ipRoutes);

export default app;