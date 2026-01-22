const express=require('express');
const {createTask,getTasks,getTaskById,updateTask,deleteTask,updateTaskPatch}=require('../controllers/taskController');
const {protect}=require('../middleware/authMiddleware');
const router=express.Router();
//router.post('/create',createTask);
router.post('/newtask',protect,createTask);
router.get('/gettasks',protect,getTasks);
//get using id  
router.get('/gettasks/:id',protect,getTaskById);
router.put('/updatetasks/:id',protect,updateTask);
router.delete('/deletetasks/:id',protect,deleteTask);
router.patch('/updatetaskpatch/:id',protect,updateTaskPatch);
module.exports=router;