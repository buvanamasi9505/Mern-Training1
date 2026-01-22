const taskModel=require('../models/task');
const mongoose=require('mongoose');

exports.createTask=async(req,res)=>{
    try{
        const {title,description,status}=req.body;
        const newTask=await taskModel.create({
            title,
            description,
            status, 
            userId:req.user.id
// assuming userId is set in req by auth middleware
        });
        
        res.status(201).json({message:'Task created successfully'});
    }
    catch(error){
        res.status(500).json({message:'Server error'});
    }
}
//get all tasks
exports.getTasks=async(req,res)=>{
    try{
        const tasks=await taskModel.find({userId:req.user.id});
        res.status(200).json(tasks);
    }   
    catch(error){
        res.status(500).json({message:'Server error'});
    }
}
//update task
exports.updateTask=async(req,res)=>{
    try{
        const {id}=req.params;
        const {title,description,status}=req.body;
        const updatedTask=await taskModel.findByIdAndUpdate(id,{
            title,
            description,        
            status
        },{new:true});
        if(!updatedTask){
            return res.status(404).json({message:'Task not found'});
        }
        res.status(200).json({message:'Task updated successfully',task:updatedTask});
    }
    catch(error){
        res.status(500).json({message:'Server error'});
    }   
}
//get task by id
 exports.getTaskById=async(req,res)=>{
    try{
        const {id}=req.params;  
        const task=await taskModel.findById(id);
        if(!task){
            return res.status(404).json({message:'Task not found'});
        }   
        res.status(200).json(task);
    }
    catch(error){
        res.status(500).json({message:'Server error'});
    }
}

//delete task
exports.deleteTask=async(req,res)=>{
    try{
        const {id}=req.params;
        const deleteTask=await taskModel.findByIdAndDelete(id);
        if(!deleteTask){
            return res.status(404).json({message:'Task not found'});
        }
        res.status(200).json({message:'Task deleted successfully'});
    }   
    catch(error){
        res.status(500).json({message:'Server error'});
    }   

}

exports.updateTaskPatch=async(req,res)=>{
    try{
        const {id}=req.params;
        const updates=req.body;
        const updatedTask=await taskModel.findByIdAndUpdate(id,
            updates,{new:true});
        if(!updatedTask){
            return res.status(404).json({message:'Task not found'});
        }
        res.status(200).json({message:'Task updated successfully',task:updatedTask});
        
    }
    catch(error){
        res.status(500).json({message:'Server error'});
    }
    
}
