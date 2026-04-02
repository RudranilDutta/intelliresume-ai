import { useState } from "react"
import axios from "axios"
import { Typography, TextField, Button, Card, CardContent } from "@mui/material"

function RegisterPage(){

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const register = async () => {

try{

await axios.post(
"http://localhost:5000/api/auth/register",
{
name,
email,
password
}
)

alert("Registration successful")

window.location.href="/login"

}catch(err){

console.log(err)

alert("Registration failed")

}

}

return(

<Card sx={{maxWidth:400}}>

<CardContent>

<Typography variant="h4">
Register
</Typography>

<br/>

<TextField
label="Name"
fullWidth
onChange={(e)=>setName(e.target.value)}
/>

<br/><br/>

<TextField
label="Email"
fullWidth
onChange={(e)=>setEmail(e.target.value)}
/>

<br/><br/>

<TextField
label="Password"
type="password"
fullWidth
onChange={(e)=>setPassword(e.target.value)}
/>

<br/><br/>

<Button
variant="contained"
fullWidth
onClick={register}
>
Register
</Button>

</CardContent>

</Card>

)

}

export default RegisterPage