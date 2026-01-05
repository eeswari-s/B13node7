import User from "../Models/User.js";
import sendMail from "../utils/Sendmail.js";

//register
export const registerUser = async(req,res)=>{
    const{name,email,password}=req.body;

    try{
        const userExists = await User.findOne({email});
        if(userExists){
            return res.status(400).json({message:"user already exist"});
        }
        await User.create({
            name,
            email,
            password
        });

        res.status(201).json({
            message:"user registered successfully",
        });
    }catch(error){
        res.status(500).json({message:"server error"});
    }
};

//login

export const loginUser = async(req,res)=>{
    const{email, password}=req.body;

    try{
        const user = await User.findOne({ email, password});
        if(!user){
            return res.status(401).json({message:"invalid email or password"});
        }
        //mail
        await sendMail(email);
        res.status(200).json({
            message:"login completed",
        });

    }catch(error){
        res.status(500).json({message:"server error"});
    }
};