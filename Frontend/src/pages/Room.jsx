import { useEffect, useState } from "react"
import Editor from "../components/Editor"
import { socket } from "../socket/socket"

export default function Room(){

 const roomId = "room123"
 const [code,setCode] = useState("// start coding")

 useEffect(()=>{

  socket.emit("join-room",roomId)

  socket.on("code-update",(newCode)=>{
    setCode(newCode)
  })

 },[])

 function handleCodeChange(newCode){

  socket.emit("code-change",{
    roomId,
    code:newCode
  })

 }

 return(

  <div>

   <h2>Real-Time Collaborative Editor</h2>

   <Editor
     code={code}
     setCode={setCode}
     onCodeChange={handleCodeChange}
   />

  </div>

 )
}