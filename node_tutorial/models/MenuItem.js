const mongoose = require('mongoose');//Importing Mongoose

const menuItemSchema= new mongoose.Schema({
    name:{
        type:String,
        required: true,
    },

    price:{
        type: Number,
        required: true,
    },

    taste:{
        type: String,
        enum: ['sweet','spicy','sour'],
    },

    is_drink:{
        type: Boolean,
        default: false,
    },

    ingridients :{
        type: [String],
        default:[],
    },

    num_sales:{
        type: Number,
        default: 0,

    }
})

const MenuItem= mongoose.model('MenuItem', menuItemSchema);
module.exports= MenuItem;