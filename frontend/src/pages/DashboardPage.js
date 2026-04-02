function DashboardPage({ analysis }){

if(!analysis){
return <h3>No analysis yet</h3>
}

return(

<div>

<h2>Resume Score</h2>

<h1>{analysis.score}/100</h1>

<h3>Missing Skills</h3>

<ul>
{analysis.missing_skills.map((s,i)=>(
<li key={i}>{s}</li>
))}
</ul>

<h3>Suggestions</h3>

<ul>
{analysis.suggestions.map((s,i)=>(
<li key={i}>{s}</li>
))}
</ul>

<h3>Interview Questions</h3>

<ol>
{analysis.interview_questions.map((q,i)=>(
<li key={i}>{q}</li>
))}
</ol>

</div>

)

}

export default DashboardPage