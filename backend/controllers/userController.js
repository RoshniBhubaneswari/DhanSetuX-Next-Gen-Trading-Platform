const UserModel = require("../model/UserModel");

const getUserData=async(req,res)=>{
    try{
        const {userId}=req.body;
        const user=await UserModel.findById({userId});
        if(!user){
            res.json({success:false,message:"User not Found"});
        }
        res.json({success:true,
            userData:{
                name:user.name,
                isAccountVerified:user.isAccountVerified
            }
        })
    }
    catch(error){
        res.json({success:false,message:"error.message"});
    }
}

module.exports={getUserData};