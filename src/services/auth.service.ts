import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma";


export const loginUser = async (email:string, password: string) => {
    const user = await prisma.user.findUnique({where: { email }});

    if(!user) throw new Error('Invalid credentials');
    
    const isValid = await bcrypt.compare(password, user.password);
    
    if(!isValid) throw new Error("Invalid credentials");

    return {id: user.id, email: user.email};
}