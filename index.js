const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Task = require('./models/Task');

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to MongoDB!"))
    .catch(err => console.log(err));

app.get('/test-modeling', async (req, res) => {

    const user = await User.create({ name: 'Clarissa Padua', email: 'clarissa@udd.edu.ph' });
    
    const task = await Task.create({ 
        title: 'Finish Data Modeling Lab', 
        userId: user._id 
    });

    const result = await Task.findById(task._id).populate('userId');
    
    res.send(result);
});

app.listen(3000, () => console.log('Server is running on port 3000'));