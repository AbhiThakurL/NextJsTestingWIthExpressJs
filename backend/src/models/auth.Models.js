import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { validateEmail, validateUsername, validatePassword } from "../utils/authValidations.js";

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, "username is required"],
            trim: true,
            minlength: [3, "Minimum 3 characters are required"],
            maxlength: [40, "Maximum 40 characters are allowed"],
            validate: {
                validator: validateUsername,
                message: (props) => props.reason || "Invalid username",
            },
        },

        email: {
            type: String,
            required: [true, "email is required"],
            trim: true,
            minlength: [3, "Minimum 3 characters are required"],
            maxlength: [40, "Maximum 40 characters are allowed"],
            validate: {
                validator: validateEmail,
                message: (props) => props.reason || "Invalid Email",
            },
        },

        password: {
            type: String,
            required: [true, "password is required"],
            trim: true,
            minlength: [6, "Password must be at least 6 characters"],
            maxlength: [100, "Password too long"],
            validate: {
                validator: validatePassword,
                message: (props) => props.reason || "Weak password",
            },
        },
    }
);


userSchema.pre("save", async function () {
    try {
        // Convert username to lowercase
        if (this.isModified("username")) {
            this.username = this.username.toLowerCase();
        }

        // Hash password only if modified
        if (this.isModified("password")) {
            const salt =  await bcrypt.genSalt(10);
            this.password = await bcrypt.hash(this.password, salt);
        }


    } catch (err) {

        console.log("Pre Hook Error")
    }
});

const registerModel = mongoose.model("register", userSchema);

export default registerModel;
