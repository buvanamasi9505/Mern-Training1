import React from 'react'
import Child from './Child';

const Parents = () => {
    const getData=(data)=>{
        console.log("Data received from Child component:",data);
    }
  return (
    <div>
        <Child send={getData}/>
    </div>
  )
}

export default Parents  