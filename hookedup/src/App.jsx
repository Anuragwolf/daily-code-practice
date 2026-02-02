import React, { useState } from "react";

const app=()=> {
  const [num,setNum] = useState(1)
  const [name, setname] = useState("")
  return (
    <div> 
      <label> enter your name</label>
      <input type="text" onChange={(e)=>{ setname(e.target.value)}}></input>
      <button onClick={()=> {console.log(name)}} >click</button>
    </div>
  )
}

export default app