import React,{useState} from "react"
import axios from "axios"

function UploadPage(){

const[file,setFile] = useState(null)
const[result,setResult] = useState(null)

const upload = async()=>{

const formData = new FormData()

formData.append("resume",file)

const res = await axios.post(
"http://localhost:5000/api/resume/upload",
formData
)

setResult(res.data)

}

return(

<div>

<h2>Upload Resume</h2>

<input type="file" onChange={(e)=>setFile(e.target.files[0])}/>

<button onClick={upload}>Analyze</button>

{result && (
<div>

<h3>Score: {result.score}</h3>

<h4>Missing Skills</h4>

<ul>
{result.missing_skills.map((s,i)=>
<li key={i}>{s}</li>
)}
</ul>

<h4>Suggestions</h4>

<ul>
{result.suggestions.map((s,i)=>
<li key={i}>{s}</li>
)}
</ul>

</div>
)}

</div>

)

}

export default UploadPage