const express = require("express")
const cors = require("cors")
const resumeRoutes = require("./routes/resumeRoutes")
const chatRoutes = require("./routes/chatRoutes")
const jobMatchRoutes = require("./routes/jobMatchRoutes")
const resumeRewriteRoutes = require("./routes/resumeRewriteRoutes")
const authRoutes = require("./routes/authRoutes")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/resume", resumeRoutes)
app.use("/api/chat", chatRoutes)
app.use("/api/jobmatch", jobMatchRoutes)
app.use("/api/rewrite", resumeRewriteRoutes)
app.use("/api/auth", authRoutes)

app.listen(5000, () => {
console.log("Server running on port 5000")
})