const mongoose = require('mongoose');
const  User = mongoose.model('User', {
    Email:{
        type : String
    },
    Lastname:{
        type : String
    },
    Firstname:{
        type : String
    },
    Age:{
        type : String
    }
})
module.exports = User;