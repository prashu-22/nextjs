"use client"

import Link from 'next/link';
import React, { useState } from 'react'
export const metadata = {
  title: 'Counter Page',
  description: 'A simple counter page',
}
const Counter = () => {
    const [counter,setCounter] = useState(0);

  return (
    <div>
        <Link href="/">Go to Home</Link>
      <h1>Counter Page</h1>
      <h2>Counter: {counter}</h2>
      <button onClick={() => setCounter(counter + 1)}>Increment</button>
      <button onClick={() => setCounter(counter - 1)}>Decrement</button>
    </div>
  )
}

export default Counter
