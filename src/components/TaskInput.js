import React from "react";

function TaskInput({
    first_Name,
    last_Name,
    setfirstName,
    setlastName,
    handleSave,
    handleUpdate,
    isUpdate,
    handleClear
}) {
    return (
        <div>
            <div>
                <label>First Name</label>
                <input
                    type="text"
                    placeholder="Enter First Name"
                    value={first_Name}
                    onChange={(e) => setfirstName(e.target.value)}
                />
            </div>

            <div>
                <label>Last Name</label>
                <input
                    type="text"
                    placeholder="Enter Last Name"
                    value={last_Name}
                    onChange={(e) => setlastName(e.target.value)}
                />
            </div>

           <div className="button-group">
            {
                !isUpdate ? 
                (
                    <button className="btn-primary" onClick={handleSave}>Save</button>
                ) : (
                    <button className="btn-success" onClick={handleUpdate}>Update</button>
                )}
                <button className="btn-danger" onClick={handleClear}>Clear</button>
        </div>
        </div>
    );
}

export default TaskInput;