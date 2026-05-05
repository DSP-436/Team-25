import { Schema, model } from "mongoose";

const userSchema=new Schema(
    {
        username:{
            type:String,
            required:[true,"name is required"],
            minLength:[4,"username should atleast be 4 chars"]
        },
        password:{
            type:String,
            required:[true,"password is required"],
            minLength:[6,"password should alteast be 6 chars"],
            maxLength:[12,"password canot exceed 12 chars"]
        },
        email:{
            type:String,
            required:[true,"email is required"],
            unique:[true,"email already exists"]
        }

    }
)

export const UserModel = model("user", userSchema);