const bcrypt = require("bcryptjs");
const express = require("express");
const router = express.Router();
const path = require("path");
const multer = require("multer");

const User = require("../models/user");

const storage = multer.diskStorage({
  destination:'./uploads',
  filename:function(req,file,cb){
    cb(null,file.fieldname+"_"+Date.now()+".png")
  }
})

const upload = multer({
  storage:storage,
  limits:{fileSize:1000000}
})

router.post('/uploadimage',upload.single('profile_pic'),(req,res)=>{
res.json({'msg':'Image uploaded successfully','sts':'1'})
})
  //http://localhost:5000/api/user/adduser
  router.post("/adduser", async (req, res) => {
    try {
      const newUser = new User({
        user_name: req.body.user_name,
        user_email: req.body.user_email,
        user_dob: req.body.user_dob,
        gender: req.body.gender,
        user_password: bcrypt.hashSync(req.body.user_password, 10),
      });

      const saveUser = await newUser.save();
      res.json(saveUser);
    } catch (error) {
      res.status(500).json({ error: error });
    }
  });

//http://localhost:5000/api/user/viewuser
router.get("/viewuser", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error });
  }
});

//http://localhost:5000/api/user/singleuser/232232
router.get("/singleuser/:userid", async (req, res) => {
  const uid = req.params.userid;
  try {
    const users = await User.findById(uid);
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error });
  }
});

//http://localhost:5000/api/user/updateuser/232232
router.put("/updateuser/:userid", async (req, res) => {
  const uid = req.params.userid;
  try {
    const users = await User.findByIdAndUpdate(
      uid,
      //req.body, ===> will take all the fields and update every data
      { $set: req.body }, // this will update the single data which i want to update. For Example - only name, only email
      { new: true },
    );
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error });
  }
});

//http://localhost:5000/api/user/deleteuser/232232
router.delete("/deleteuser/:userid", async (req, res) => {
  const uid = req.params.userid;
  try {
    const users = await User.findByIdAndDelete(uid);
    res.status(200).json({ msg: "User has deleted successfully", sts: "1" });
  } catch (error) {
    res.status(500).json({ error: error });
  }
});

module.exports = router;
