import { useState } from 'react'

function Forms() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    gender: '',
    skills: ''
  })

  const [submittedData, setSubmittedData] = useState(null)

  const change = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmittedData(formData)
  }

  return (
    <div style={{ margin: '20px' }}>
      <h1>Forms</h1>
      <form onSubmit={handleSubmit}>
        <label><b>Name:</b></label>
        <input type="text" name="name" value={formData.name} onChange={change} />
        <br />
        <label><b>Email:</b></label>
        <input type="text" name="email" value={formData.email} onChange={change} />
        <br />
        <label><b>Password:</b></label>
        <input type="password" name="password" value={formData.password} onChange={change} />
        <br />
        <label><b>Phone:</b></label>
        <input type="text" name="phone" value={formData.phone} onChange={change} />
        <br />
        <label><b>Gender:</b></label>
        <input type="radio" name="gender" value="male" checked={formData.gender === 'male'} onChange={change} />
        <label>Male</label>
        <input type="radio" name="gender" value="female" checked={formData.gender === 'female'} onChange={change} />
        <label>Female</label>
        <br />
        <label><b>Skills:</b></label>
        <input type="text" name="skills" value={formData.skills} onChange={change} />
        <br />
        <button type="submit">Submit</button>
      </form>

      {submittedData && (
        <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Submitted Details:</h3>
          <p><b>Name:</b> {submittedData.name}</p>
          <p><b>Email:</b> {submittedData.email}</p>
          <p><b>Password:</b> {submittedData.password}</p>
          <p><b>Phone:</b> {submittedData.phone}</p>
          <p><b>Gender:</b> {submittedData.gender}</p>
          <p><b>Skills:</b> {submittedData.skills}</p>
        </div>
      )}
    </div>
  )
}

export default Forms