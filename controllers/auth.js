const User = require("../models/user.js");
const bcrypt = require("bcrypt");



let home = (req, res) => {
    res.render('home.ejs')
}

const showSignUpForm = (req, res) => {
    res.render('auth/sign-up.ejs')
}

const showSignInForm = (req, res) => {
    res.render('auth/sign-in.ejs')
}


const signUp = async (req, res) => {
  const userInDatabase = await User.findOne({ username: req.body.username });
  if (userInDatabase) {
    return res.send("Username already taken.");
  }
  if (req.body.password !== req.body.confirmPassword) {
  return res.send("Password and Confirm Password must match");
  }
  const hashedPassword = bcrypt.hashSync(req.body.password, 10);
  req.body.password = hashedPassword;
  
  const user = await User.create(req.body);
  res.send(`Thanks for signing up ${user.username}`);

  res.send("Form submission accepted!");
};

const signIn = async (req, res) => {
    const userInDatabase = await User.findOne({ username: req.body.username });
if (!userInDatabase) {
  return res.send("Login failed. Please try again.");
}
}




module.exports = {
    home,
    showSignUpForm,
    signUp,
    showSignInForm,
    signIn
}