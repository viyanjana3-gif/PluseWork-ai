import React, { useState } from 'react';
import axios from 'axios'

const allowedDomain = "https://jsonplaceholder.typicode.com";

const api = axios.create({
    baseURL: allowedDomain
})

//domain whitelisting
api.interceptors.request.use((config) => {
    const url = new URL(config.url, config.baseURL)

    if (url.origin !== allowedDomain) {
        throw new Error("Request to unallowed domain blocked")
    }

    return config;
});

const Students = () => {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    //get students
    const getstudents = async () => {
        try {
            const response = await api.get("/users");
            setStudents(response.data);
        } catch (error) {
            console.error("Error fetching students:", error);
        }
    };

    //add students
    const addStudent = async () => {
        try {
            const response = await api.post("/users", {
                name: name,
                email: email
            });

            setStudents([...students, response.data]);
            setName("");
            setEmail("");
        } catch (error) {
            console.error("Error adding student:", error);
        }
    };

    //update students
    const updateStudent = async (id) => {
        try {
            const response = await api.put(`/users/${id}`, {
                name: name,
                email: email
            });

            const updatedStudent = students.map(student =>
                student.id === id ? response.data : student
            );

            setStudents(updatedStudent);
            setName("");
            setEmail("");

        } catch (error) {
            console.error("Error updating student:", error);
        }
    };

    return (
        <div>
            <p>Student data</p>

            <button onClick={getstudents}>
                Get Students
            </button>

            <br /><br />

            <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="text"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <ul>
                {
                    students.map((student, index) => (
                        <li key={index}>
                            {student.name} - {student.email}
                         <br/>
                            <button
                                className="bg-[#F2DCE5] text-[#713F56] p-2 rounded hover:bg-[#E5C2D0]"
                                onClick={() => {
                                    setName(student.name);
                                    setEmail(student.email);
                                }}
                            >
                                Edit
                            </button>
                             <br/>
                            <button
                                className="bg-purple-400 text-white p-2 rounded hover:bg-purple-700"
                                onClick={() => updateStudent(student.id)}
                            >
                                Update Student
                            </button>
                        </li>
                    ))
                }
            </ul>

            <br />

            <button onClick={addStudent}>
                Add Student
            </button>

        </div>
    )
}

export default Students