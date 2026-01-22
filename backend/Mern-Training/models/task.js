const mongoose=require('mongoose');
const TaskSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:['pending','in-progress','completed'],
        default:'pending'
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
}});
//model creation
module.exports=mongoose.model("Tasks",TaskSchema);
//task means collection name -we need to export this model to other files