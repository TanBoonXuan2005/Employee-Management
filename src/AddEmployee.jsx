import React, {useState, useEffect} from 'react';

const API_URL = 'https://employees-three.vercel.app/employees'

export default function AddEmployee() {
    const [name, setName] = useState('')
    const [position, setPosition] = useState('')
    const [department, setDepartment] = useState('')
    const [yearsAtCompany, setYearsAtCompany] = useState('')
    const [employees, setEmployees] = useState([])
    const [errorMessage, setErrorMessage] = useState('')

    const fetchEmployees = () => {
        fetch(API_URL)
        .then(response => response.json())
        .then(data => setEmployees(data))
        .catch((err) => setErrorMessage('Failed to fetch employees.'))
    }

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault()
        setErrorMessage('');

        const newEmployee = { name, position, department, yearsAtCompany };

        fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newEmployee),
            })
            .then((res) => res.json())
            .then(() => {
                fetchEmployees();
                setName('');
                setPosition('');
                setDepartment('');
                setYearsAtCompany('');
            })
            .catch((err) => console.error(err));
    }

    return(
        <div>
            <h1>Employee Management</h1>
            <h2>➕Add Employee</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    value={name} 
                    placeholder='Name' 
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input 
                    value={position} 
                    placeholder='Position' 
                    onChange={(e) => setPosition(e.target.value)}
                    required
                />
                <input 
                    value={department} 
                    placeholder='Department' 
                    onChange={(e) => setDepartment(e.target.value)}
                    required
                />
                <input 
                    value={yearsAtCompany} 
                    placeholder='Years at Company' 
                    onChange={(e) => setYearsAtCompany(e.target.value)}
                    required
                />
                <button type='submit'>Add Employee</button>
                <p>All fields are required.</p>
            </form>
            {errorMessage && <p style={{color: 'red'}}>{errorMessage}</p>}
            <h3>Current Employees</h3>
            <ul>
                {employees.map((emp, index) => (
                    <li key={emp.id || index}>
                        {emp.name} - {emp.position} ({emp.department}) - {emp.yearsAtCompany} yrs
                    </li>
                ))}
            </ul>
        </div>
    )
}