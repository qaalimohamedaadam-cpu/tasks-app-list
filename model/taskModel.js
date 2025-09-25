
import mongoose from "mongoose";

const tasksSchema =  new mongoose.Schema({
    title:{
        type:String,
        required: true

    },
    iscompleted:{
        type:Boolean,
        default:false
    }
})
const Tasks =mongoose.model("tasks",tasksSchema)
export default Tasks