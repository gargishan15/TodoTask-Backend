import mongoose from 'mongoose';

const connectDB = async() => {
    try{
        const connection = await mongoose.connect(process.env.MONGO_URL);
        console.log("DB connected successfully");
    } catch(error){
        console.log("DB connection failed", error);
    }  
}

export default connectDB;