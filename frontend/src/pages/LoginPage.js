import { useState } from "react"
import axios from "axios"
import { Typography, Button, TextField, Card, CardContent } from "@mui/material"

function LoginPage(){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const login = async () => {

try{

const res = await axios.post(
"http://localhost:5000/api/auth/login",
{
email,
password
}
)

localStorage.setItem("token",res.data.token)

alert("Login successful")

window.location.href="/dashboard"

}catch(err){

console.log(err)

alert("Login failed")

}

}

return(

<Card sx={{maxWidth:400, margin:"auto", marginTop:"100px"}}>

<CardContent>

<Typography variant="h4">
Login
</Typography>

<br/>

<TextField
label="Email"
fullWidth
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<br/><br/>

<TextField
label="Password"
type="password"
fullWidth
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<br/><br/>

<Button
variant="contained"
fullWidth
onClick={login}
>
Login
</Button>

<br/><br/>

<Button
variant="text"
fullWidth
onClick={()=>window.location.href="/register"}
>
Create Account
</Button>

</CardContent>

</Card>

)

}

export default LoginPage