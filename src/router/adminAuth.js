const express = require("express");
const User = require("../models/User");
const Admin = require("../models/Admin")
const Drug = require("../models/DrugValidation")

const router = new express.Router();

router.post("/sign_up", async (req, res) => {
  try {
    const admin = new Admin(req.body);
    await admin.save();
    res.redirect(`/admin/dashboard/${admin._id}`);
    console.log(admin);
  } catch (err) {
    res.status(500).send(err);
  }
});

router.get("/signup", (req, res) => {
  res.render("adminSign");
});

router.get("/admin/dashboard/:id", async (req, res) => {
  try {
    const admin = await Admin.findById(req.params.id);
    const drug = await Drug.find()
    if (!admin) {
        res.status(404).send('No admin page found')
    }
    res.render("adminDashboard", {
        name: admin.name,
        id: admin._id,
        drug: drug
    });
  } catch (err) {
    res.status(500).send(err);
  }
});

router.post("/log_in", async (req, res) => {
  try {
    const user = await Admin.verifyCredentials(
      req.body.email,
      req.body.password
    );
    // const token = await user.generateToken()
    console.log(user);
    res.redirect(`/admin/dashboard/${user._id}`);
  } catch (err) {
    res.status(401).send(`error: ${err.message}`);
  }
});

router.get("/admin/login", (req, res) => {
  res.render("log_in");
});

router.get("/employees", async (req, res) => {
    try {
        const employee = await User.find()
        if (!employee) {
            res.status(404).send(`unable to find employee`)
        }
        console.log(employee)
        res.render("allEmployee", {employee: employee})
    } catch (err) {
        res.status(500).send(`error: ${err.message}`);
    }
})

module.exports = router;
