const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.register = async (req, res) => {
try{
        const { name, email, password } = req.body;
        // check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        // hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        // create new user  
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });}
    catch (error) {
        res.status(500).json({ message: 'Server error' });}
    }
    exports.login = async (req, res) => {
    // login logic here
    try {
        const { email, password } = req.body;  
        // check if user exists
        const existingUser = await User.findOne({ email });     
        if (!existingUser) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }       
        // compare password
        const isMatch = await bcrypt.compare(password, existingUser.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        //jwt token generation can be added here for session management
        const token = jwt.sign({ userId: existingUser._id },process.env.JWT_SECRET, { expiresIn: '1d' });
        res.json({token });

        res.status(200).json({ message: 'Login successful' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }    
}