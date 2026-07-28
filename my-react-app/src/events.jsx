import { useState } from 'react'

function Evvnts() {
  const [isLightOn, setIsLightOn] = useState(false)
  const [statusMessage, setStatusMessage] = useState('Hover or click the buttons/picture to trigger events!')

  const toggleLight = () => {
    setIsLightOn((prev) => !prev)
    setStatusMessage(!isLightOn ? 'Light turned ON 💡' : 'Light turned OFF 🌙')
  }

  const turnOn = () => {
    setIsLightOn(true)
    setStatusMessage('Light turned ON 💡')
  }

  const turnOff = () => {
    setIsLightOn(false)
    setStatusMessage('Light turned OFF 🌙')
  }

  return (
    <div
      style={{
        margin: '20px',
        padding: '20px',
        border: '2px solid #333',
        borderRadius: '12px',
        backgroundColor: isLightOn ? '#fffde7' : '#1e293b',
        color: isLightOn ? '#0f172a' : '#f8fafc',
        transition: 'all 0.3s ease',
        textAlign: 'center',
        maxWidth: '450px'
      }}
    >
      <h2>React Events - Light ON / OFF Switch 💡</h2>

      <div style={{ margin: '15px 0' }}>
        <button
          onMouseOver={() => alert("hello mowaa.")}
          style={{
            padding: '8px 16px',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: '#3b82f6',
            color: '#fff',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          mouse hover
        </button>
      </div>

      <p style={{ fontWeight: '500', minHeight: '24px' }}>{statusMessage}</p>

      {/* Light Picture Display */}
      <div style={{ margin: '15px 0' }}>
        <img
          src={isLightOn ? '/light_on.png' : '/light_off.png'}
          alt={isLightOn ? 'Light ON' : 'Light OFF'}
          onClick={toggleLight}
          onMouseOver={() => setStatusMessage('Hovering on Light Picture! Click to toggle.')}
          onMouseLeave={() => setStatusMessage('Hover or click the buttons/picture to trigger events!')}
          style={{
            width: '100%',
            maxWidth: '350px',
            height: '240px',
            objectFit: 'cover',
            borderRadius: '12px',
            cursor: 'pointer',
            boxShadow: isLightOn ? '0 0 25px rgba(253, 224, 71, 0.8)' : '0 4px 10px rgba(0,0,0,0.5)',
            transition: 'box-shadow 0.3s ease, transform 0.2s ease'
          }}
        />
      </div>

      {/* Control Buttons */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '10px' }}>
        <button
          onClick={turnOn}
          onMouseOver={() => setStatusMessage('Hovering on TURN ON button')}
          style={{
            padding: '10px 20px',
            fontSize: '15px',
            fontWeight: 'bold',
            backgroundColor: '#22c55e',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          TURN ON 💡
        </button>

        <button
          onClick={turnOff}
          onMouseOver={() => setStatusMessage('Hovering on TURN OFF button')}
          style={{
            padding: '10px 20px',
            fontSize: '15px',
            fontWeight: 'bold',
            backgroundColor: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          TURN OFF 🌙
        </button>
      </div>
    </div>
  )
}

export default Evvnts
