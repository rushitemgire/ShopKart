import React, { useEffect, useState } from 'react'

function Count() {
    const [count, setCount] = useState(0);
    const [counter, setCounter] = useState(0);

    useEffect(() => {
        console.log('Side effect Code');
    }, [count]);
  return (
    <div>
      <h1>Count : {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <h1>Counter : {counter}</h1>
      <button onClick={() => setCounter(counter + 1)}>Incr-Counter</button>
    </div>
  )
}

export default Count
