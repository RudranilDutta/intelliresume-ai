const express = require("express")
const axios = require("axios")
const { getResumeText } = require("../store/resumeStore")

const router = express.Router()

router.post("/", async(req,res)=>{

try{

const question = req.body.question
const resume = getResumeText()

const prompt = `
Answer based on resume.

Resume:
${resume}

Question:
${question}
`

const response = await axios.post(
"http://localhost:11434/api/generate",
{
model:"mistral",
prompt,
stream:false
}
)

res.json({answer:response.data.response})

}catch(err){
res.status(500).json({error:"Chat failed"})
}

})

module.exports = router