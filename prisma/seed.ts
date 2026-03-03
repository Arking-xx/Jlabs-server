import { prisma } from "../src/lib/prisma";
import bcrypt from "bcrypt"

async function main(){
    const hashedPassword = await bcrypt.hash("password123", 10);
    
    const user = await prisma.user.upsert({
            where: {email: "jonathan@gmail.com"},
            update: {},
            create: {
                email: "jonathan@gmail.com",
                password: hashedPassword
            },
    })

    console.log('Seeded user', user);
}

main()
    .catch((e)=> {
        console.error(e);
        process.exit(1);
    }).finally(async ()=> {
        await prisma.$disconnect();
    })