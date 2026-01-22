const mongoose=require('mongoose');
const UserSchema= new mongoose.Schema({
    name:{
        type:String,
        min:3
    },
        email:{
            type:String,
            required:true,
            unique:true
        },
        password:{
            type:String,
            required:true,
            min:6
        }
});
//model creation
module.exports=mongoose.model("User",UserSchema);
//user means collection name -we need to export this model to other files