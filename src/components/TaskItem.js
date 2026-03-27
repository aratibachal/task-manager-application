import React from "react";

function TaskItem({ item, index, handleEdit, handleDelete }) {
    return (
        <tr>
            <td>{index + 1}</td>
            <td>{item.id}</td>
            <td>{item.firstName}</td>
            <td>{item.lastName}</td>
            <td>
                <button className="btn-primary" onClick={() => handleEdit(item.id)}>EDIT</button>
                <button className="btn-danger" onClick={() => handleDelete(item.id)}>DELETE</button>
            </td>
        </tr>
    );
}

export default TaskItem;