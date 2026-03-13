import { useState, useEffect } from 'react';

function UserList() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const storedEmployees = JSON.parse(localStorage.getItem('registeredEmployees')) || [];
    setEmployees(storedEmployees);
  }, []);

  return (
    <div>
      <h1>Registered Employees</h1>
      {employees.length === 0 ? (
        <p>No employees registered yet.</p>
      ) : (
        <ul>
          {employees.map((employee, index) => (
            <li key={index}>
              <strong>{employee.name}</strong> - {employee.email} - {employee.department}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserList;