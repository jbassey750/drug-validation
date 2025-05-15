const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const { clear } = require("console");
require("./db/mongoose");
const User = require("./models/User");
const Admin = require("./models/Admin");

const userRouter = require('./router/userAuth')
const drugRouter = require('./router/drug');
const adminRouter = require('./router/adminAuth');

const publicStaticPath = path.join(__dirname, "../public");

const port = process.env.PORT || 4040;

const app = express();

app.set("view engine", "hbs");
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(publicStaticPath));

app.use(userRouter)
app.use(drugRouter)
app.use(adminRouter)

app.listen(port, () => {
  console.log("listening on port" + port);
});
