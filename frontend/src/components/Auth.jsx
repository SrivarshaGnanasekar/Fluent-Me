import React, {useState} from 'react'
const handleLogin = async ()=>{
const form = new FormData(); form.append('username', username); form.append('password', password)
try{
const r = await API.post('/auth/login', form)
if(r.data.ok){
onLogin(r.data.user, r.data.token)
}else setMsg(r.data.msg)
}catch(e){ setMsg(e.response?.data?.msg || 'Login failed') }
}


return (
<div className="max-w-xl mx-auto p-6">
<div className="card">
<div className="flex gap-4 mb-4">
<button className={`px-3 py-2 rounded ${tab==='login'?'bg-indigo-600 text-white':''}`} onClick={()=>setTab('login')}>Login</button>
<button className={`px-3 py-2 rounded ${tab==='register'?'bg-indigo-600 text-white':''}`} onClick={()=>setTab('register')}>Register</button>
</div>


{msg && <div className="mb-4 text-sm text-red-600">{msg}</div>}


<div>
<label className="block text-sm">Username</label>
<input className="w-full p-2 border rounded mb-2" value={username} onChange={e=>setUsername(e.target.value)} />


<label className="block text-sm">Password</label>
<input className="w-full p-2 border rounded mb-2" type="password" value={password} onChange={e=>setPassword(e.target.value)} />


{tab==='register' && (
<>
<label className="block text-sm">Full name</label>
<input className="w-full p-2 border rounded mb-2" value={fullName} onChange={e=>setFullName(e.target.value)} />
</>
)}


<div className="mt-4">
{tab==='login' ? <button onClick={handleLogin} className="px-4 py-2 rounded bg-indigo-600 text-white">Login</button>
: <button onClick={handleRegister} className="px-4 py-2 rounded bg-indigo-600 text-white">Register</button>}
</div>


<div className="mt-2 text-sm text-gray-500">Demo account: demo / demo123</div>
</div>
</div>
</div>
)
}