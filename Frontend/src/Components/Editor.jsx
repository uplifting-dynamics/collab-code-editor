import MonacoEditor from "@monaco-editor/react"

export default function Editor({ code, setCode, onCodeChange }) {

 function handleChange(value){
   setCode(value)
   onCodeChange(value)
 }

 return(
  <MonacoEditor
   height="90vh"
   defaultLanguage="javascript"
   value={code}
   onChange={handleChange}
  />
 )
}