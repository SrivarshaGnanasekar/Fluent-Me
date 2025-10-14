import React, {useRef, useState} from 'react'


export default function AudioRecorder({onRecorded}){
const [recording, setRecording] = useState(false)
const mediaRef = useRef(null)
const chunksRef = useRef([])
const recorderRef = useRef(null)


const start = async () =>{
const stream = await navigator.mediaDevices.getUserMedia({audio:true})
mediaRef.current = stream
recorderRef.current = new MediaRecorder(stream)
chunksRef.current = []
recorderRef.current.ondataavailable = (e)=>chunksRef.current.push(e.data)
recorderRef.current.onstop = ()=>{
const blob = new Blob(chunksRef.current, {type:'audio/webm'})
onRecorded(blob)
mediaRef.current.getTracks().forEach(t=>t.stop())
}
recorderRef.current.start()
setRecording(true)
}  
const stop = ()=>{
recorderRef.current.stop()
setRecording(false)
}


return (
<div className="flex gap-2 items-center">
{!recording ? <button onClick={start} className="px-3 py-2 rounded bg-green-500 text-white">Record</button>
: <button onClick={stop} className="px-3 py-2 rounded bg-red-500 text-white">Stop</button>}
</div>
)
}