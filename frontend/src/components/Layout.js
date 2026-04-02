import { Box } from "@mui/material"
import Sidebar from "./Sidebar"

function Layout({ children }){

return(

<Box sx={{display:"flex"}}>

<Sidebar/>

<Box sx={{flex:1,padding:3}}>
{children}
</Box>

</Box>

)

}

export default Layout