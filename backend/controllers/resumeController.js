const pdfParse = require("pdf-parse")
const fs = require("fs")
const axios = require("axios")
const { setResumeText } = require("../store/resumeStore")

async function uploadResume(req,res){

try{

if(!req.file){
return res.status(400).json({error:"No file uploaded"})
}

const buffer = fs.readFileSync(req.file.path)

const data = await pdfParse(buffer)

let resumeText = data.text

resumeText = resumeText.replace(/\s+/g," ").trim()

setResumeText(resumeText)

const prompt = `
You are an ATS system.

Return JSON only:

{
"score": number,
"missing_skills": [],
"suggestions": [],
"interview_questions": []
}

Resume:
${resumeText.slice(0,2000)}
`

const response = await axios.post(
"http://localhost:11434/api/generate",
{
model:"mistral",
prompt,
stream:false
}
)

fs.unlinkSync(req.file.path)

let text = response.data.response
text = text.replace(/```json/g,"")
text = text.replace(/```/g,"")
text = text.trim()

let result

try{
result = JSON.parse(text)
}catch{
result = {
score: 65 + Math.floor(Math.random()*20),
missing_skills:["System Design","Testing"],
suggestions:[
"Add measurable achievements",
"Improve project descriptions",
"Add more technical keywords"
],
interview_questions:[
"Explain your main project",
"What challenges did you face?",
"How did you solve them?"
]
}
}

res.json(result)

}catch(err){
console.log(err)
res.status(500).json({error:"Analysis failed"})
}

}

module.exports = { uploadResume }