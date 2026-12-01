// Blueprint for a  project object
import mongoose from "mongoose";

const { Schema, model } = mongoose;

const projectSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
}, { timestamps: true });

// Hash the password before saving, but only if it's new or has been changed
projectSchema.pre('save', async function () {
    if (this.password && (this.isNew || this.isModified('password'))) {
        this.password = await bcrypt.hash(this.password, 10);
    }
});

// Compare the provided password with the hashed password in the database
userSchema.methods.isCorrectPassword = async function (password) {
    if (!this.password) return false; // If there's no password (e.g., GitHub login), return false
    return bcrypt.compare(password, this.password)
};

// Hide the password field when converting the user document to JSON
userSchema.set('toJSON', {
    transform: (doc, ret) => {
        delete ret.password;
        return ret;
    },
});

// Create and export the User model
const User = model("User", userSchema);

export default User;