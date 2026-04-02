import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { useState } from "react"

import Layout from "./components/Layout"

import UploadPage from "./pages/UploadPage"
import DashboardPage from "./pages/DashboardPage"
import ChatPage from "./pages/ChatPage"
import ReportPage from "./pages/ReportPage"
import JobMatchPage from "./pages/JobMatchPage"
import ResumeRewritePage from "./pages/ResumeRewritePage"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"

function App(){

const [analysis,setAnalysis] = useState(null)
const token = localStorage.getItem("token")

return(

<BrowserRouter>

<Routes>

<Route path="/login" element={<LoginPage/>}/>
<Route path="/register" element={<RegisterPage/>}/>

<Route
path="/*"
element={
token ? (
<Layout>

<Routes>

<Route path="/" element={<UploadPage setAnalysis={setAnalysis}/>}/>
<Route path="/dashboard" element={<DashboardPage analysis={analysis}/>}/>
<Route path="/chat" element={<ChatPage/>}/>
<Route path="/reports" element={<ReportPage analysis={analysis}/>}/>
<Route path="/jobmatch" element={<JobMatchPage/>}/>
<Route path="/rewrite" element={<ResumeRewritePage/>}/>

</Routes>

</Layout>
) : (
<Navigate to="/login"/>
)
}
/>

</Routes>

</BrowserRouter>

)

}

export default App