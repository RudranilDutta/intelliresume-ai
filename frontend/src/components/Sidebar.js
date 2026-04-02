import { List, ListItemButton, ListItemText } from "@mui/material"
import { useNavigate } from "react-router-dom"

function Sidebar(){

const navigate = useNavigate()

return(

<div style={{width:"220px",background:"#eee",minHeight:"100vh"}}>

<List>

<ListItemButton onClick={()=>navigate("/")}>
<ListItemText primary="Upload Resume"/>
</ListItemButton>

<ListItemButton onClick={()=>navigate("/dashboard")}>
<ListItemText primary="Dashboard"/>
</ListItemButton>

<ListItemButton onClick={()=>navigate("/reports")}>
<ListItemText primary="Reports"/>
</ListItemButton>

<ListItemButton onClick={()=>navigate("/chat")}>
<ListItemText primary="Chat"/>
</ListItemButton>

<ListItemButton onClick={()=>navigate("/jobmatch")}>
<ListItemText primary="Job Match"/>
</ListItemButton>

<ListItemButton onClick={()=>navigate("/rewrite")}>
<ListItemText primary="Resume Rewriter"/>
</ListItemButton>

<ListItemButton onClick={()=>{
localStorage.removeItem("token")
window.location.href="/login"
}}>
<ListItemText primary="Logout"/>
</ListItemButton>

</List>

</div>

)

}

export default Sidebar