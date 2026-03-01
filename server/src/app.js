require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const User = require("./models/user");

app.use(express.json());
app.use(cors());




const port = process.env.PORT || 8000;
//middelware
app.use(express.json());
app.use(cors());



//mongodb connection
mongoose.connect(process.env.DB_URL)
.then(() => console.log('great connected to DB'))
.catch((error) => console.log('failed to connect beacuse of :', error))



//routes
app.get('/', (req, res) => {
    res.send('Wellcome to Decode404');
});


// SIGNUP API
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ message: "User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // save user
    const user = new User({
      name,
      email,
      password: hashedPassword
    });

    await user.save();

    res.json({ message: "Signup successful" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// LOGIN API
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // check user
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ message: "User not found" });
    }

    // check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ message: "Invalid password" });
    }

    // create token
    const token = jwt.sign(
      { id: user._id },
      "secret123",
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


//contact user
app.post('/contact', async (req, res) => {
  const { firstName, lastName, email, phoneNumber, country, message } = req.body;

  try {
    const newcontact = new contact({
      firstName,
      lastName,
      email,
      phoneNumber,
      country,
      message
    });

    await newcontact.save();

    res.status(201).json({
      message: "User registered successfully"
    });

  } catch (error) {
    console.log(error);
    res.status(400).json({
      message: "Error in registration",
      error: error.message
    });
  }
});




//listening
app.listen(port,() => {
      console.log(`server is running on http://${process.env.HOSTNAME}:${port}`);
})