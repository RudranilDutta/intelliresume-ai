const express = require("express")
const axios = require("axios")
const { getResumeText } = require("../store/resumeStore")

const router = express.Router()

router.get("/", async(req,res)=>{

const resume = getResumeText()

const prompt = `
Improve this resume professionally.

Resume:
${resume}
`

const response = await axios.post(
"http://localhost:11434/api/generate",
{
model:"mistral",
prompt,
stream:false
}
)

res.json({rewrite:response.data.response})

})

module.exports = router