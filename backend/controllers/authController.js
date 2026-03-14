const UserModel=require('../model/UserModel');
const bcrypt= require ('bcryptjs');
const jwt= require ('jsonwebtoken');
const transporter=require('../config/nodemailer');

const register=async (req,res)=>{
    const {name,email,password}=req.body;
    if(!name || !email || !password){
        return res.json({success:false,messagae:"All fields are required"});
    }
    try{
        const existingUser=await UserModel.findOne({email});
        if(existingUser){
            res.json({success:false,message:"User already exists"});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const newUser=new UserModel({
            name,
            email,
            password:hashedPassword,
        });
        await newUser.save();
        const token=jwt.sign({id:newUser._id},process.env.JWT_SECRET,{expiresIn:'7d'});
        res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENV==="production",
            sameSite:process.env.NODE_ENV==="production" ? "none" : "lax",
            maxAge:7*24*60*60*1000,
        });
        //Sending welcome email
        const mailOptions={
            from:process.env.SENDER_EMAIL,
            to:email,
            subject:"Welcome to Zerodha",
            text:`Welcome to Zerodha website.Your account has been created with email id:${email}`
        }
        await transporter.sendMail(mailOptions);
        res.json({success:true,message:"User registered successfully"});
    }catch(error){
        res.json({success:false,message:error.message});
    };
}

const login=async(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        res.json({success:false,message:"All fields are required"});
    }
    try{
        const user=await UserModel.findOne({email});
        if(!user){
            res.json({success:false,message:"Invalid Email"});
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            res.json({success:false,message:"Invalid Password"});
        }
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'});
        res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENV==="production",
            sameSite:process.env.NODE_ENV==="production" ? "none" : "lax",
            maxAge:7*24*60*60*1000,
        });
        res.json({success:true,message:"Login Successful"});
    }catch(error){
        res.json({success:false,message:error.message});
    };
}

const logout=async(req,res)=>{
    try{
        res.clearCookie("token",{
            httpOnly:true,
            secure:process.env.NODE_ENV==="production",
            sameSite:process.env.NODE_ENV==="production" ? "none" : "lax",
        });
        res.json({success:true,message:"Logout Successful"});
    }catch(error){
     res.json({success:false,message:error.message});
    }
}

//Send Verification Otp to the User's Email
const sendVerifyOtp=async(req,res)=>{
    try{
        const {userId}=req.body;
        const user=await UserModel.findById(userId);
        if(user.isAccountVerified){
            res.json({success:false, message:"Account Already verified"})
        }
        const otp=String(Math.floor(100000 + Math.random() * 900000));

        user.verifyOtp=otp;
        user.verifyOtpExpireAt=Date.now()+24*60*60*1000;

        await user.save();

        const mailOptions={
            from:process.env.SENDER_EMAIL,
            to:user.email,
            subject:"Account Verification OTP",
            text:`Your OTP is ${otp}. Verify your account using this OTP.`
        }
        await transporter.sendMail(mailOptions);
        res.json({success:true, message:"Verification OTP Sent on Email"});

    }catch(error){
        res.json({success:false, message:error.messagessss});
    }
}

const verifyEmail=async(req,res)=>{
    const {userId,otp}=req.body;
    if(!userId||!otp){
        res.json({success:false,message:"Missing Details"});
    }
    try{
        const user=await UserModel.findById(userId);
        if(!userId){
            res.json({success:false,message:"User not found"});
        }
        if(user.verifyOtp===''||user.verifyOtp!==otp){
            res.json({success:false,message:"Invalid OTP"});
        }
        if(user.verifyOtpExpireAt<Date.now()){
            res.json({success:false,message:"OTP Expired"});
        }
        user.isAccountVerified=true;
        user.verifyOtp="";
        user.verifyOtpExpireAt=0;

        await user.save();
        res.json({success:true,message:"Email verified successfully"});
    }
    catch(error){
        res.json({success:false, message:error.message});
    }
}

const isAuthenticated=async(req,res)=>{
    try{
        res.json({success:true});
    }
    catch(error){
        res.json({success:false,message:error.message});
    }
}

const sendResetOtp=async(req,res)=>{
    const {email} = req.body;
    if (!email){
        res.json({success:false,message:"Email is requires"});
    }
    try{
        const user=await UserModel.findOne({email});
        if(!user){
            res.json({success:false,message:"User not found"});
        }
        const otp=String(Math.floor(100000+Math.random()*900000));
        user.resetOtp=otp;
        user.resetOtpExpireAt=Date.now()+15*60*1000;
        await user.save();
        const mailOptions={
            rom:process.env.SENDER_EMAIL,
            to:user.email,
            subject:"Password Reset OTP",
            text:`Your OTP for resetting your password is ${otp}. Use this OTP to procceed with resetting your password.`
        };
        await transporter.sendMail(mailOption);
        res.json({success:true, message:"OTP Sent to your Email"});

    }catch(error){
        res.json({success:false, message:error.message});
    }
}

//Reset user Password
const resetPassword=async(req,res)=>{
    const {email,otp,newPassword}=req.body;
    if(!email|| !otp || !newPassword){
        res.json({success:false,message:"All the fields are required"});
    }
    try{
        const user=await UserModel.findOne({email});
        if(!user){
            res.json({success:false,message:"User not found"});
        }
        if(user.resetOtp==="" || user.resetOtp!==otp){
            res.json({success:false,message:"Invalid OTP"});
        }
        if(user.resetOtpExpireAt<Date.now()){
            res.json({success:false,message:"OTP Expired"});
        }

        const hashedPassword=await bcrypt.hash(newPassword,10);
        user.password=hashedPassword;
        user.resetOtp="";
        user.resetOtpExpireAt=0;
        await user.save();
        res.json({success:true,message:"Password has been reset successfully"});
    }
    catch(error){
        res.json({success:false,message:error.message});
    }
}

module.exports={isAuthenticated, login, logout, register, sendVerifyOtp, verifyEmail, sendResetOtp, resetPassword};