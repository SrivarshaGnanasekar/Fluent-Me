import React, {useState} from 'react'
const fd = new FormData(); fd.append('file', f); fd.append('reference_text', task)
const r = await API.post('/transcribe', fd, { headers:{'Content-Type':'multipart/form-data'} })
setResult(r.data)
}


return (
<div className="card">
<div className="flex items-center justify-between">
<h3 className="text-xl">Game Mode</h3>
<div>
<select value={level} onChange={e=>{ setLevel(e.target.value); setTask(GAME_TASKS[e.target.value][0]) }} className="p-2 border rounded">
<option>Beginner</option>
<option>Intermediate</option>
<option>Advanced</option>
</select>
<button onClick={newChallenge} className="ml-2 px-3 py-2 rounded bg-gray-100">New</button>
</div>
</div>


<div className="mt-4 p-4 bg-gray-50 rounded">
<div className="font-bold text-center text-lg">{task}</div>
</div>


<div className="mt-4">
<AudioRecorder onRecorded={handleBlob} />
</div>


{result && (
<div className="mt-4">
<div>Transcript: <div className="p-2 bg-white rounded mt-1">{result.transcript}</div></div>
<div>Accuracy: {result.accuracy ? (result.accuracy*100).toFixed(1) : 'N/A'}%</div>
</div>
)}
</div>
)
}