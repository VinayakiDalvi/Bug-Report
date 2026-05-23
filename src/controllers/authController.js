import express from "express";
import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";

const register = async (req,res)=>{
    const {name,email,password,role}=req.body;

    //check if user exists
    const userExists = await prisma.user.findUnique({
        where : {email:email},
    });

    if(userExists){
        return res.status(400).json({error:"User already exists with this email"});
    }

    //hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password,salt);
    //create usre
    const user = await prisma.user.create({
        data:{
            name,
            email,
            password:hashedPassword,
            role,
        },
    });
    const token = generateToken(user.id,res);
    res.status(201).json({
        status:"success",
        data:{
            user:{
                id:user.id,
                name: name,
                email:email, 
                role:role, 
            },
            token,
        }
    });
}

const login = async (req,res)=>{
    const {email,password}  =req.body;

    //check if user exists
    const userFound = await prisma.user.findUnique({
        where:{email:email},
    });
    if(!userFound){
        return res.status(401).json({error:"Invalid email or password."});
    }

    //check is password correct
    const isCorrect = await bcrypt.compare(password,userFound.password);
    if(!isCorrect){
        return res.status(401).json({error:"Invalid email or password."});
    }

    //successful login 
    //generate JWT
    const token = generateToken(userFound.id,res);

    res.status(200).json({
        status:"success",
        data:{
            user:{
                id:userFound.id,
                name:userFound.name,
                email:userFound.email,
                role:userFound.role,
            },
            token,
        }
    });
}


const logout = async (req,res)=>{
    res.cookie("jwt","",{
        httpOnly:true,
        expires: new Date(0),
    });
    res.status(200).json({
        status: "success",
        message:"Logged out successfully",
    });
}
export {register,login,logout}

