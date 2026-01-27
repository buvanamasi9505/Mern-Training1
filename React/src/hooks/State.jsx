import React from 'react'
import { useState } from 'react'
const State = () => {
    const [count, setCount] = useState(0);
    const [liked, setLiked] = useState(false);
    const [disliked, setDisliked] = useState(false);
  return (

    <div>
        👍
        <button onClick={()=>setLiked(liked+1)}>Like {liked}</button>
        👎
        <button onClick={()=>setDisliked(disliked+1)}>Dislike {disliked}</button>
        <h1>Count: {count}</h1>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
    )
    
}

export default State