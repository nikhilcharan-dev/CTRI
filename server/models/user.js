import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: { type: String, required: true },
    profilePhoto: { type: String, default: null },
    gender: { type: String, enum: ['Male', 'Female', 'Other'], default: 'Other' },
    dob: { type: Date, default: null },
    email: { type: String, required: true, unique: true },
    bio: { type: String, default: "Elite Coder" },
    password: { type: String, required: true },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;

// verified: { type: Boolean, default: false },