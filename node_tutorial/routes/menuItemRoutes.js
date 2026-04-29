const express = require('express')
const router=express.Router();
const MenuItem = require('./../models/MenuItem');

router.post('/menu', async (req, res) => {
  try {
    const data = new Person(req.body);
    const saved = await data.save();
    res.status(200).json(saved);
  } catch (err) {
    console.error(err); // 👈 IMPORTANT
    res.status(500).json({ error: err.message });
  }
});

router.get('/menu',async(req,res)=>{
    try{
        const data = await MenuItem.find();
        console.log('data fetched');
        res.status(200).json(data);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'})
    }
})

//oye hoyeeeR
//hemlo jihh g
module.exports = router;
