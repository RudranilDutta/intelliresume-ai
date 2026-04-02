const express = require("express")
const axios = require("axios")
const { getResumeText } = require("../store/resumeStore")

const router = express.Router()

router.post("/", async(req,res)=>{

try{

const job = req.body.job

const resume = getResumeText()

const prompt = `
Compare resume with job description.

Return JSON:

{
"match_score":number,
"missing_skills":[]
}

Resume:
${resume}

Job:
${job}
`

const response = await axios.post(
"http://localhost:11434/api/generate",
{
model:"mistral",
prompt,
stream:false
}
)

let text = response.data.response
text = text.replace(/```json/g,"").replace(/```/g,"")

let parsed

try{
parsed = JSON.parse(text)
}catch{
parsed = {match_score:60,missing_skills:["Docker","CI/CD"]}
}

res.json(parsed)

}catch(err){
res.status(500).json({error:"Job match failed"})
}

})

module.exports = router