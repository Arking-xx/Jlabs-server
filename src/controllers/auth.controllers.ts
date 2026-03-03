import { Request, Response } from "express";
import { loginUser } from "../services/auth.service";

export const login = async(req: Request, res:Response) => {
    const { email, password } = req.body;
    
    if(!email || !password) {
        return res.status(400).json({message: "Email and Password are required"});
    }
    try{
        const user = await loginUser(email, password);
        return res.send({ user });
    }catch(error: any){
        return res.status(401).json({ message: error.message });
    }
}