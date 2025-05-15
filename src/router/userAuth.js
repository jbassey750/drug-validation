const express = require("express");
const User = require("../models/User");
const Admin = require("../models/Admin")
const Drug = require("../models/DrugValidation")

const router = new express.Router();

router.post("/signup", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.redirect(`/employee/dashboard/${user._id}`);
    console.log(user);
  } catch (err) {
    res.status(500).send(err);
  }
});

router.get("/", (req, res) => {
  res.render("signup");
});

router.get("/employee/dashboard/:id", async (req, res) => {
  try {
    const employee = await User.findById(req.params.id);
    const drug = await Drug.find()
    console.log(drug);
    if (!employee) {
        res.status(404).send('No employee found 404')
    }
    res.render('employeeDashboard', {
        name: employee.name,
        id: employee._id,
        drug: drug,
    })
  } catch (err) {
    res.status(500).send(err);
  }
});

router.post("/login", async (req, res) => {
  try {
    const user = await User.verifyCredentials(
      req.body.email,
      req.body.password
    );
    // const token = await user.generateToken()
    console.log(user);
    res.redirect(`/employee/dashboard/${user._id}`);
  } catch (err) {
    res.status(401).send(`error: ${err.message}`);
  }
});

router.get("/login", (req, res) => {
  res.render("login");
});

// add drug 
router.post('/employee-add-drug', async (req, res) => {
    try {
        const drug = new Drug(req.body)
        await drug.save();
        console.log(drug);
        res.redirect(`/drugs`)
    } catch (err) {
        res.status(500).send(err.message);
    }
})

router.get("/add-drug/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            res.status(404).send(`Drug Page not found`);
        }
        res.render("employeeAddDrug", {
            id: user._id,
            name: user.name,
        });
    } catch (err) {
        res.status(500).send(`error: ${err.message}`)
    }
    
})

// DETELE 
router.delete("/deleteDrugs/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await Drug.findByIdAndDelete(id);
      res.status(200).json({ message: "Drug deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

module.exports = router;
