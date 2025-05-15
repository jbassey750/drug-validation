const express = require("express");
const User = require("../models/User");
const Admin = require("../models/Admin")
const Drug = require("../models/DrugValidation")

const router = new express.Router();

router.post('/verify', async (req, res) => {
    try {
        const verify = req.body.drugCode;
        console.log(verify);
        
        // Ensure the query is an object
        const drug = await Drug.findOne({ drugCode: verify }); 
        
        if (!drug) {
            // res.status(200).json(drug);
            res.render('validation', {
                status: 'Drugs not verifieid'
            })
            console.log(drug);
           
        } else {
            res.render('validation', {
                name: drug.drugName,
                type: drug.drugType,
                code: drug.drugCode,
                manufactureDate: drug.manufactureDate,
                expiringDate: drug.expiringDate,
                manufacturer: drug.manufacturer
            })
        }
        
        // res.status(404).json({ error: 'Drug not found' });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
});


router.get('/verification', async (req, res) => {
    try {
        
    } catch (err) {
        res.status(404).send(err);
    }
    res.render('validation')
})

router.get('/drugs', async (req, res) => {
    try {
        const drug = await Drug.find()
        res.render('drug', {drug: drug})
    } catch (err) {
        res.status(404).send(err);
    }
})

module.exports = router