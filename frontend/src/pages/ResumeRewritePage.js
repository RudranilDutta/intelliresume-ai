import { useState } from "react"
import axios from "axios"
import { Typography, Button, TextField, Card, CardContent } from "@mui/material"

function ResumeRewritePage(){

const [text,setText] = useState("")
const [result,setResult] = useState("")
const [loading,setLoading] = useState(false)

const rewrite = async () => {

if(!text){
alert("Enter resume text")
return
}

try{

setLoading(true)

const response = await axios.post(
"http://localhost:5000/api/rewrite/rewrite",
{
text
}
)

setResult(response.data.rewrite)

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
AI Resume Rewriter
</Typography>

<br/>

<TextField
label="Paste Resume Bullet"
multiline
rows={6}
fullWidth
value={text}
onChange={(e)=>setText(e.target.value)}
/>

<br/><br/>

<Button
variant="contained"
onClick={rewrite}
>
Rewrite
</Button>

<br/><br/>

{loading && <p>Rewriting...</p>}

{result && (

<Card>

<CardContent>

<Typography variant="h6">
Improved Version
</Typography>

<pre style={{whiteSpace:"pre-wrap"}}>
{result}
</pre>

</CardContent>

</Card>

)}

</div>

)

}

export default ResumeRewritePage