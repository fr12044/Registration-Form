import { useState } from 'react';
import './App.css';
import { ToastContainer, toast } from 'react-toastify'

function App() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }))
  }

  const validate = () => {
    const newErrors = {}

    if (!form.name) {
      newErrors.name = 'Name is required'
    }

    if (!form.email || !form.email.includes('@')) {
      newErrors.email = "You haven't entered your email or it doesn't contain @"
    }

    if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (form.confirmPassword.length < 6) {
      newErrors.confirmPassword = 'Confirm password must be at least 6 characters'
    }

    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = 'Passwords must match'
    }

    return newErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const newErrors = validate()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})
    toast.success('Form submitted!')

    setForm({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    })
  }

  return (
    <div className="App">
      <form className="form" onSubmit={handleSubmit}>
        <h1>Registration Form</h1>

        <div className="field">
          <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} className={errors.name ? 'error-input' : ''}/>
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="field">
          <input type="text" name="email" placeholder="Email" value={form.email} onChange={handleChange} className={errors.email ? 'error-input' : ''}/>
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="field">
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} className={errors.password ? 'error-input' : ''}/>
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>

        <div className="field">
            <input type="password" name="confirmPassword" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} className={errors.confirmPassword ? 'error-input' : ''}/>
            {errors.confirmPassword && (<p className="error-text">{errors.confirmPassword}</p>)}
        </div>

        <button type="submit">Submit</button>
      </form>

      <ToastContainer />
    </div>
  )
}

export default App