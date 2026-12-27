import { useEffect, useState } from "react";
import { getStudents, addStudent, deleteStudent } from "./services/studentService";
import "./App.css";

function App() {
    const [students, setStudents] = useState([]);
    const [form, setForm] = useState({
        rollNo: "",
        name: "",
        age: "",
        branch: ""
    });
    const [message, setMessage] = useState("");

    const loadStudents = async () => {
        try {
            const data = await getStudents();
            setStudents(data);
        } catch (error) {
            setMessage("Could not load students. Check backend.");
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await addStudent({ ...form, age: Number(form.age) });
            setForm({ rollNo: "", name: "", age: "", branch: "" });
            setMessage("Student added successfully!");
            loadStudents();
        } catch (error) {
            setMessage(error.message);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteStudent(id);
            setMessage("Student deleted successfully!");
            loadStudents();
        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <div className="container">
            <header>
                <h1>Student Management System</h1>
                <p>MERN Stack Application</p>
            </header>

            <section className="form-section">
                <h2>Add New Student</h2>
                <form onSubmit={handleSubmit}>
                    <input name="rollNo" placeholder="Roll Number" value={form.rollNo} onChange={handleChange} required />
                    <input name="name" placeholder="Student Name" value={form.name} onChange={handleChange} required />
                    <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} required />
                    <input name="branch" placeholder="Branch" value={form.branch} onChange={handleChange} required />
                    <button type="submit">Add Student</button>
                </form>
                {message && <p className="message">{message}</p>}
            </section>

            <section className="list-section">
                <h2>Student List ({students.length})</h2>
                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Roll No.</th>
                                <th>Name</th>
                                <th>Age</th>
                                <th>Branch</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((student) => (
                                <tr key={student._id}>
                                    <td>{student.rollNo}</td>
                                    <td>{student.name}</td>
                                    <td>{student.age}</td>
                                    <td>{student.branch}</td>
                                    <td>
                                        <button className="delete-btn" onClick={() => handleDelete(student._id)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {students.length === 0 && (
                                <tr>
                                    <td colSpan="5">No students found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

export default App;
