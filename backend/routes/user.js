const express = require('express');
const router = express.Router();
const User = require('../models/user');

router.post('/add', async (req,res)=>{
    try{
        data=req.body;
        const user= new User(data);
        savedUser = await user.save();
        res.send(savedUser);
    }catch(error){
        res.send(error);
    }
})

router.get('/getall', async (req,res) => {
    try {
        const users = await User.find();
        console.log(users);
        res.send(users);
    } catch (error) {
        res.send(error);
    }
});

router.put('/update/:id', async (req,res) => {
    try {
        myid = req.params.id;
        newData = req.body;
        updatedUser = await User.findByIdAndUpdate({_id: myid} , newData);
        res.send(updatedUser);
    } catch (error) {
        res.send(error);
    }
});

router.delete('/delete/:id', async (req,res) => {
    try {
        myid = req.params.id;
        deletedUser = await User.findByIdAndDelete({_id: myid});
        res.send(deletedUser);
    } catch (error) {
        res.send(error);
    }
});

module.exports = router;