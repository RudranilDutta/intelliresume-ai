import { Card, CardContent, Typography } from "@mui/material"
import {
RadialBarChart,
RadialBar,
RadarChart,
Radar,
PolarGrid,
PolarAngleAxis,
PolarRadiusAxis
} from "recharts"

function AnalyticsSidebar({ analysis }) {

if(!analysis){
return null
}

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

return (

<div style={{
width:"320px",
padding:"20px",
borderLeft:"1px solid #ddd",
background:"#fafafa"
}}>

<Card sx={{mb:3}}>

<CardContent>

<Typography variant="h6">
Resume Score
</Typography>

<RadialBarChart
width={250}
height={200}
innerRadius="70%"
outerRadius="100%"
data={scoreData}
startAngle={180}
endAngle={0}
>

<RadialBar
minAngle={15}
background
clockWise
dataKey="value"
/>

</RadialBarChart>

</CardContent>

</Card>

<Card sx={{mb:3}}>

<CardContent>

<Typography variant="h6">
Skill Radar
</Typography>

<RadarChart width={250} height={220} data={skillData}>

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

</div>

)

}

export default AnalyticsSidebar