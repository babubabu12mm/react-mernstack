import GrandChild from '../grandchild.jsx'

function Child({ name, count }) {
  return (
    <div>
      <h3>Child received: {name}</h3>
      <GrandChild count={count} />
    </div>
  )
}

export default Child