import { useState } from 'react';

function Registration() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    department: '',
    employeeId: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Save to localStorage
    const existingEmployees = JSON.parse(localStorage.getItem('registeredEmployees')) || [];
    existingEmployees.push(formData);
    localStorage.setItem('registeredEmployees', JSON.stringify(existingEmployees));
    alert('Registration submitted!');
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      location: '',
      department: '',
      employeeId: ''
    });
  };

  return (
    <div>
      <h1>Employee Registration</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          /><br/><br/>
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          /><br/><br/>
        </div>
        <div>
          <label htmlFor="phone">Contact Number:</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          /><br/><br/>
        </div>
        <div>
          <label htmlFor="location">Location:</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          /><br/><br/>
        </div>
        <div>
          <label htmlFor="department">Department:</label>
          <input
            type="text"
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          /><br/><br/>
        </div>
        <div>
          <label htmlFor="employeeId">Employee ID:</label>
          <input
            type="text"
            id="employeeId"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            required
          /><br/><br/>
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Registration;