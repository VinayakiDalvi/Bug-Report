import { PrismaClient } from "@prisma/client";


//for getting logs for dev and prod env set into env file
const prisma = new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
});

const connectDB = async ()=>{
    try{
        await prisma.$connect();
        console.log("DB connected via prisma.");
    }catch(err){
        console.log(`Database Connect error: ${err.message}`);
        process.exit(1);
    }
};
const disconnectDB = async ()=>{
    await prisma.$disconnect();
}

export {connectDB, disconnectDB, prisma};