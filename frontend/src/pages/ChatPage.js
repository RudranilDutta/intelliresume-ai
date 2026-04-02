import { useState } from "react"
import axios from "axios"

function ChatPage(){

const [question,setQuestion] = useState("")
const [answer,setAnswer] = useState("")

const ask = async () => {

const res = await axios.post(
"http://localhost:5000/api/chat/ask",
{ question }
)

setAnswer(res.data.answer)

}

return(

<div>

<h2>Chat With Resume</h2>

<input
value={question}
onChange={(e)=>setQuestion(e.target.value)}
placeholder="Ask about the resume"
/>

<button onClick={ask}>
Ask
</button>

<br/><br/>

<pre>{answer}</pre>

</div>

)

}

export default ChatPage