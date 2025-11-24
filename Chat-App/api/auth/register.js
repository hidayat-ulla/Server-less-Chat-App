import { connectDB } from "../db";
import mongooes from "mongoose";
import user from "../models/user";
import bcrypt from "bcryptjs";

export default async function handler (req,res){
    if(req.method !== "POST")
        return res.status(405).end();

    if(!name) return res.status(400).json({message:"Name is required"});
    if(!email) return res.status(400).json({message:"Email is required"});
    if(!password) return res.status(400).json({message:"Password is required"});

    await connectDB();

    const exists = await user.findOne({email});
    if(exists){
        return res.status(422).json({message:"User already exists"});
    }
    const user = await user.create({
        name,
        email,
        password: await bcrypt.hash(password,10),
    });

    const token = jwt.sign(
        {
            userId: user._id,
            email: user.email,
        },
        process.env.JWT_SECRET,
      
    );
    res.json({ user, token});
}