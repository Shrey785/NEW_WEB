import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
// Schema is a blueprint that defines the structure, data types, and validation rules for your data.
const userSchema = new Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true, // Convert the username to lowercase before saving it to the database
            uppercase: false, // Do not convert the username to uppercase
            trim: true, // Remove leading and trailing whitespace from the username
            minlength: 1, // Minimum length of the username
            maxlength: 20, // Maximum length of the username
        },
        password: {
            type: String,
            required: true,
            minlength: 6, // Minimum length of the password
            maxlength: 50, // Maximum length of the password
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        }
    },
    {
        timestamps: true, // Automatically add createdAt and updatedAt fields to the schema
    }

)

// before saving any password we need to hash it

userSchema.pre("save", async function (next) {
    // Check if the password field has been modified
    if (!this.isModified("password")) return // If not modified, proceed to the next middleware
        this.password = await bcrypt.hash(this.password, 10); // Hash the password using bcrypt with a salt round of 10

});

//compare passwords
userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password); // Compare the provided password with the hashed password stored in the database
}
export const User = mongoose.model("User", userSchema); // Create a model named "User" based on the userSchema