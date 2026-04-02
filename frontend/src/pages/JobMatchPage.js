import { useState } from "react"
import axios from "axios"
import { Typography, Button, TextField, Card, CardContent } from "@mui/material"

function JobMatchPage(){

const [jobDescription,setJobDescription] = useState("")
const [result,setResult] = useState("")
const [loading,setLoading] = useState(false)

const analyzeMatch = async () => {

if(!jobDescription){
alert("Paste job description")
return
}

try{

setLoading(true)

const response = await axios.post(
"http://localhost:5000/api/job/match",
{
jobDescription
}
)

setResult(response.data.analysis)

}catch(err){

console.log(err)

}
finally{
setLoading(false)
}

}

return(

<div style={{maxWidth:"800px"}}>

<Typography variant="h4">
Job Description Match
</Typography>

<br/>

<TextField
label="Paste Job Description"
multiline
rows={8}
fullWidth
value={jobDescription}
onChange={(e)=>setJobDescription(e.target.value)}
/>

<br/><br/>

<Button
variant="contained"
onClick={analyzeMatch}
>
Analyze Match
</Button>

<br/><br/>

{loading && <p>Analyzing...</p>}

{result && (

<Card>

<CardContent>

<pre style={{whiteSpace:"pre-wrap"}}>
{result}
</pre>

</CardContent>

</Card>

)}

</div>

)

}

export default JobMatchPage