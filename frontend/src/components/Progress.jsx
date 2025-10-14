import React, {useEffect, useState} from 'react'
import API from '../utils/api'


export default function Progress({user}){
const [progress, setProgress] = useState([])
useEffect(()=>{
API.get('/progress', { params:{ user_id: user.id } }).then(r=>setProgress(r.data.progress)).catch(console.error)
},[])
return (
<div className="card">
<h3>Your Progress</h3>
<div className="mt-4">
{progress.length===0 && <div>No practice data yet</div>}
{progress.map((p,i)=> (
<div key={i} className="p-3 border-b last:border-b-0">
<div className="flex justify-between"><div className="font-semibold">{p.task}</div><div className={p.passed? 'text-green-600':'text-red-600'}>{(p.accuracy*100).toFixed(1)}%</div></div>
<div className="text-sm text-gray-500">{p.completed_at}</div>
</div>
))}
</div>
</div>
)
}