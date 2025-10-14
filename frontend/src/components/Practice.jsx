import React, {useState} from 'react'
setUploading(true)
const fd = new FormData(); fd.append('file', f); fd.append('reference_text', refText); fd.append('language', language)
try{
const r = await API.post('/transcribe', fd, { headers:{'Content-Type':'multipart/form-data'} })
setResult(r.data)
}catch(e){ console.error(e); alert('Error') }
setUploading(false)
}


return (
<div>
<div className="card">
<h3 className="text-xl">Practice Mode</h3>
<textarea className="w-full p-3 border rounded mt-3" rows={4} value={refText} onChange={e=>setRefText(e.target.value)} />


<div className="flex gap-4 mt-3">
<div>
<label className="block text-sm">Language</label>
<select value={language} onChange={e=>setLanguage(e.target.value)} className="p-2 border rounded">
<option value="en">en</option>
<option value="hi">hi</option>
<option value="es">es</option>
<option value="fr">fr</option>
</select>
</div>
<div>
<label className="block text-sm">Upload</label>
<input type="file" accept="audio/*" onChange={handleUploadFile} />
</div>
</div>


<div className="mt-4">
<AudioRecorder onRecorded={handleBlob} />
</div>


{uploading && <div className="mt-4">Processing...</div>}


{result && (
<div className="mt-4">
<h4 className="font-semibold">Result</h4>
<div className="mt-2">Transcript: <div className="p-3 bg-gray-50 rounded mt-1">{result.transcript}</div></div>
{result.accuracy!=null && <div className="mt-2">Accuracy: {(result.accuracy*100).toFixed(1)}%</div>}
<div className="mt-2" dangerouslySetInnerHTML={{__html: highlightDifferences(refText, result.transcript||'')}} />
</div>
)}
</div>
</div>
)
}