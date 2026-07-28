import './count.css'
import { useEffect, useState } from 'react'
import Child from './child.jsx'

function Count() {
  const [count, setCount] = useState(0)
  const [mobile, setMobile] = useState('motorola')
  const [lunch, setLunch] = useState('')

  useEffect(() => {
    document.title = `Count: ${count}`
  }, [count])

  return (
    <div className="count">
      <h1>Count: {count}</h1>
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button onClick={() => setCount(count + 1)}>+1</button>
        <button onClick={() => setCount(count - 1)}>-1</button>
        <button onClick={() => setCount(0)}>reset</button>
      </div>

      <h2>Mobile: {mobile}</h2>
      <button onClick={() => setMobile('iphone')}>buy iphone</button>
      <button onClick={() => setMobile('android')}>change</button>

      <h2>Android: {mobile === 'android' ? 'android' : 'iphone'}</h2>

      <h2>I had my lunch: {lunch}</h2>
      <button onClick={() => setLunch('yes')}>Yes</button>
      <button onClick={() => setLunch('no')}>No</button>

      <Child name="babu" count={count} />
    </div>
  )
}

export default Count