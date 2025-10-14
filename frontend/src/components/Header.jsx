import React from 'react'


export default function Header({user, onLogout, setActiveTab}){
return (
<div className="flex items-center justify-between">
<div className="flex items-center gap-4">
<img src={`https://api.dicebear.com/6.x/identicon/svg?seed=${user.username}`} width={64} className="rounded-full" />
<div>
<h3 className="text-lg font-semibold">Welcome, {user.full_name || user.username}</h3>
<p className="text-sm text-gray-500">Practice daily to build consistent improvement</p>
</div>
</div>
<div className="flex items-center gap-2">
<button onClick={()=>setActiveTab(0)} className="px-3 py-2 rounded bg-indigo-100">Home</button>
<button onClick={()=>setActiveTab(1)} className="px-3 py-2 rounded bg-indigo-100">Practice</button>
<button onClick={()=>setActiveTab(2)} className="px-3 py-2 rounded bg-indigo-100">Game</button>
<button onClick={()=>setActiveTab(3)} className="px-3 py-2 rounded bg-indigo-100">Leaderboard</button>
<button onClick={()=>setActiveTab(4)} className="px-3 py-2 rounded bg-indigo-100">Progress</button>
<button onClick={onLogout} className="ml-2 px-4 py-2 rounded bg-gradient-to-r from-indigo-500 to-purple-600 text-white">Logout</button>
</div>
</div>
)
}