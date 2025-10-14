import React, {useEffect, useState} from 'react'
import API from '../utils/api'


export default function Leaderboard(){
const [rows, setRows] = useState([])
useEffect(()=>{
API.get('/leaderboard').then(r=>setRows(r.data.rows)).catch(console.error)
},[])
return (
<div className="card">
<h3>Leaderboard</h3>
<div className="mt-3">
{rows.length===0 && <div>No attempts yet</div>}
{rows.map((r,i)=> (
<div key={i} className="flex justify-between p-2 border-b last:border-b-0">
<div className="font-semibold">#{i+1} {r.username}</div>
<div className="text-indigo-600 font-bold">{(r.avg_acc*100).toFixed(1)}%</div>
</div>
))}
</div>
</div>
)
}