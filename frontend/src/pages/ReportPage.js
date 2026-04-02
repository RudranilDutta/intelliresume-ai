import { Card, CardContent, Typography } from "@mui/material"

import {
RadialBarChart,
RadialBar,
RadarChart,
Radar,
PolarGrid,
PolarAngleAxis,
PolarRadiusAxis,
BarChart,
Bar,
XAxis,
YAxis,
Tooltip
} from "recharts"

function ReportPage({ analysis }) {

if(!analysis){
return <Typography>No report available. Upload resume first.</Typography>
}

/* Dummy fallback values since backend returns text */
const scoreData = [
{ name:"Score", value:70 }
]

const skillData = [
{ skill:"Frontend", value:60 },
{ skill:"Backend", value:65 },
{ skill:"AI", value:40 },
{ skill:"DevOps", value:30 },
{ skill:"Database", value:70 }
]

const missingSkills = [
{ name:"Docker", value:1 },
{ name:"AWS", value:1 },
{ name:"System Design", value:1 }
]

return (

<div style={{display:"flex",flexDirection:"column",gap:"30px"}}>

{/* SCORE METER */}

<Card>

<CardContent>

<Typography variant="h5">
Resume Score
</Typography>

<RadialBarChart
width={300}
height={220}
innerRadius="70%"
outerRadius="100%"
data={scoreData}
startAngle={180}
endAngle={0}
>

<RadialBar
dataKey="value"
fill="#1976d2"
/>

</RadialBarChart>

</CardContent>

</Card>

{/* SKILL RADAR */}

<Card>

<CardContent>

<Typography variant="h5">
Skill Radar
</Typography>

<RadarChart width={400} height={250} data={skillData}>

<PolarGrid/>

<PolarAngleAxis dataKey="skill"/>

<PolarRadiusAxis/>

<Radar
dataKey="value"
stroke="#1976d2"
fill="#1976d2"
fillOpacity={0.6}
/>

</RadarChart>

</CardContent>

</Card>

{/* MISSING SKILLS */}

<Card>

<CardContent>

<Typography variant="h5">
Missing Skills
</Typography>

<BarChart width={400} height={250} data={missingSkills}>

<XAxis dataKey="name"/>

<YAxis/>

<Tooltip/>

<Bar dataKey="value" fill="#ff4d4f"/>

</BarChart>

</CardContent>

</Card>

</div>

)

}

export default ReportPage