import React from "react";
import TaskItem from "./TaskItem";

function TaskList({ data, handleEdit, handleDelete }) {
    return (
        <table border="1" style={{ marginTop: "20px", width: "100%" }}>
            <thead>
                <tr>
                    <th>Sr.No.</th>
                    <th>Id</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {data.length > 0 ? (
                    data.map((item, index) => (
                        <TaskItem
                            key={item.id}
                            item={item}
                            index={index}
                            handleEdit={handleEdit}
                            handleDelete={handleDelete}
                        />
                    ))
                ) : (
                    <tr>
                         <td colSpan="5" className="no-data">
                            No records found
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    );
}

export default TaskList;