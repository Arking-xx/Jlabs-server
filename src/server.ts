import express, {Request, Response} from "express";
import cors from "cors";

import authRoutes from "./routes/auth.route";
import ipRoutes from "./routes/ip.route";


const app = express();


app.use(cors({
    origin: 'http://localhost:5173'
}))

app.use(express.json());

app.get("/", (req: Request, res: Response)=> {
    res.send("Server is running fine");
})

app.use("/api", authRoutes );
app.use("/api", ipRoutes);

export default app;