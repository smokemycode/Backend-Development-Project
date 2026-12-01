// Blueprint for a user object
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const { Schema, model } = mongoose;

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        match: [/.+\@.+\..+/, "Please fill a valid email address"],
    },
    password: {
        type: String,
        minlength: 8,
        required: true,
    },
},
{ timestamps: true });

// Hash the password before saving, but only if it's new or has been changed
userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10);
});

// Compare the provided password with the hashed password in the database
userSchema.methods.isCorrectPassword = function (password) {
    return bcrypt.compare(password, this.password);
};

// Create and export the User model
const User = model("User", userSchema);

export default User;