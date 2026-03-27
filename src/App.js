import React, { useEffect, useState } from "react";
import "./App.css";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import { EmployeeData } from "./EmployeeData";

function App() {
    const [data, setData] = useState([]);
    const [first_Name, setfirstName] = useState("");
    const [last_Name, setlastName] = useState("");
    const [id, setId] = useState(0);
    const [isUpdate, setIsUpdate] = useState(false);

    useEffect(() => {
        setData(EmployeeData || []);
    }, []);

    // EDIT
    const handleEdit = (id) => {
        const dt = data.find((item) => item.id === id);
        if (dt) {
            setIsUpdate(true);
            setId(id);
            setfirstName(dt.firstName);
            setlastName(dt.lastName);
        }
    };

    // DELETE
    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete?")) {
            const updatedData = data.filter((item) => item.id !== id);
            setData(updatedData);
        }
    };

    // SAVE
    const handleSave = (e) => {
        e.preventDefault();

        if (!first_Name || !last_Name) {
            alert("Both fields are required");
            return;
        }

        const newId =
            data.length > 0
                ? Math.max(...data.map((item) => item.id)) + 1
                : 1;

        const newObject = {
            id: newId,
            firstName: first_Name,
            lastName: last_Name,
        };

        setData([...data, newObject]);
        handleClear();
    };

    // UPDATE
    const handleUpdate = () => {
        const updatedData = data.map((item) =>
            item.id === id
                ? { ...item, firstName: first_Name, lastName: last_Name }
                : item
        );

        setData(updatedData);
        handleClear();
    };

    // CLEAR
    const handleClear = () => {
        setId(0);
        setfirstName("");
        setlastName("");
        setIsUpdate(false);
    };

    return (
        <div className="app-container" style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>Task Manager Application</h1>

            <TaskInput
                first_Name={first_Name}
                last_Name={last_Name}
                setfirstName={setfirstName}
                setlastName={setlastName}
                handleSave={handleSave}
                handleUpdate={handleUpdate}
                isUpdate={isUpdate}
                handleClear={handleClear}
            />

            <TaskList
                data={data}
                handleEdit={handleEdit}
                handleDelete={handleDelete}
            />
        </div>
    );
}

export default App;