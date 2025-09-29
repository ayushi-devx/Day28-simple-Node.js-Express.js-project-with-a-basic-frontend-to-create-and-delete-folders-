import { useState } from "react"
import axios from 'axios'


function App() {
  const[value,setvalue]=useState("");
  async function handlercreate(){
    const data=await axios.post('http://localhost:2000/create',{data:value});
    console.log('create',data);
  }
  async function handlerdelete(){
    const data=await axios.post('http://localhost:2000/delete',{data:value});
    console.log("delete",data);
  }

  return (
    <>
     <input type="text" onChange={(e)=>setvalue(e.target.value)} />
     <button onClick={handlercreate}>create</button>
     <button onClick={handlerdelete}> delete </button>
    </>
  )
}

export default App
