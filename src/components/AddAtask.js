import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/actions";
import { v4 as uuidv4 } from "uuid";

const AddAtask = () => {
  const [description, setDescription] = useState("");

  const dispatch = useDispatch();

  const handleAdd = () => {
    if (description.trim() === "") return;

    const newTask = {
      id: uuidv4(),
      description: description,
      isDone: false,
    };

    dispatch(addTask(newTask));
    setDescription("");
  };

  return (
    <div style={{ margin: "20px" }}>
      <input
        type="text"
        value={description}
        placeholder="Add a new task..."
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AddAtask;