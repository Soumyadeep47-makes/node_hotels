const express = require('express')
const app=express();
const db= require('./db')

const bodyParser = require('body-parser');
app.use(bodyParser.json());




app.get('/', function(req,res){
    res.send('Welcome to my hotel... How I can help you?, we have list of menus')
})




const personRoutes = require('./routes/personRoutes');
const menuItemsRoutes = require('./routes/menuItemRoutes')

app.use('/person',personRoutes);
app.use('/menu',menuItemsRoutes);

app.use(express.json());
app.listen(3000, ()=>{
    console.log('listening on port 3000');

})