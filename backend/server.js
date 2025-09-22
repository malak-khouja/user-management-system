const express = require('express');
require('./config/connect');
const userRoute = require('./routes/user');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

app.use('/user',userRoute)

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});