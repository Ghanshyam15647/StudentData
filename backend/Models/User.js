import mongoose from 'mongoose';

const userSchema = new mongoose.Schema ({
    Id:{
        type: Number
    },
    name: {
        type: String,
        required: true
    },
    dob:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true    
    },
    password:{
        type: String,
        required: true
    }

});
export default mongoose.model('User', userSchema);