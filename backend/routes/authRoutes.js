const express = require("express")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const mysql = require("mysql2")

const router = express.Router()

const db = mysql.createConnection({
host:"localhost",
user:"root",
password:"Apple@1234",
database:"intelliresume_ai"
})

const JWT_SECRET = "secret123"

/* REGISTER */

router.post("/register", async (req,res)=>{

try{

const {name,email,password} = req.body

const hashed = await bcrypt.hash(password,10)

db.query(
"INSERT INTO users (name,email,password) VALUES (?,?,?)",
[name,email,hashed],
(err,result)=>{

if(err){
console.log(err)
return res.status(500).json({error:"Registration failed"})
}

res.json({message:"User registered successfully"})

})

}catch(err){

res.status(500).json({error:"Server error"})

}

})

/* LOGIN */

router.post("/login",(req,res)=>{

const {email,password} = req.body

db.query(
"SELECT * FROM users WHERE email=?",
[email],
async (err,result)=>{

if(err || result.length===0){
return res.status(400).json({error:"Invalid credentials"})
}

const user = result[0]

const match = await bcrypt.compare(password,user.password)

if(!match){
return res.status(400).json({error:"Invalid credentials"})
}

const token = jwt.sign(
{ id:user.id,email:user.email },
JWT_SECRET,
{ expiresIn:"1d" }
)

res.json({token})

})

})

module.exports = router