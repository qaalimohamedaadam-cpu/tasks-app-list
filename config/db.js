import mongoose from "mongoose";
const connectDb = async()=>{
    try {
        //connected mongodb
       await mongoose.connect("mongodb+srv://qali:qalipass123@cluster0.zw5hmnj.mongodb.net/taskdb?retryWrites=true&w=majority&appName=Cluster0")
        console.log("Database connected succcessfully")
    } catch (error) {
        console.log(error.message)
        
    }

}
export default connectDb
