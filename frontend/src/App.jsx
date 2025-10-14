import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Auth from './components/Auth'
import Practice from './components/Practice'
import Game from './components/Game'
import Leaderboard from './components/Leaderboard'
import Progress from './components/Progress'
import API from './utils/api'


export default function App(){
const [user, setUser] = useState(() => {
const raw = localStorage.getItem('fm_user')
return raw ? JSON.parse(raw) : null
})
const [activeTab, setActiveTab] = useState(0)


useEffect(() => {
if (user) localStorage.setItem('fm_user', JSON.stringify(user))
else localStorage.removeItem('fm_user')
}, [user])


if(!user) return <div className="container"> <Auth onLogin={(u, token)=>{ setUser(u); localStorage.setItem('fm_token', token) }} /> </div>


return (
<div className="container">
<Header user={user} onLogout={()=>{ setUser(null); localStorage.removeItem('fm_token'); localStorage.removeItem('fm_user') }} setActiveTab={setActiveTab} />


<div className="mt-6">
<div className="grid grid-cols-4 gap-6">
<div className="col-span-4">
{activeTab===0 && <div className="hero card"><h2 className="text-2xl">Welcome to FluentMe</h2><p>Practice to improve your pronunciation</p></div>}
{activeTab===1 && <Practice user={user} />}
{activeTab===2 && <Game user={user} />}
{activeTab===3 && <Leaderboard />}
{activeTab===4 && <Progress user={user} />}
</div>
</div>
</div>


<div className="mt-8 text-center text-sm text-gray-600">FluentMe — React + FastAPI demo</div>
</div>
)
}