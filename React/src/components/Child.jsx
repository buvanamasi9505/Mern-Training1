import React from 'react'

const Child = ({send}) => {
  return (
    <div>
        <button onClick={()=>send("Hello from Child")}>Send Data</button>
    </div>
  )
}

export default Child