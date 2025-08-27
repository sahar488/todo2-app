import { useDispatch } from "react-redux";
import { toggleTask } from "../redux/actions";
import EditTask from "./EditTask";


const Task = ({ id, description, isDone }) => {
    const dispatch = useDispatch()

    const handleClick = () => {
        dispatch(toggleTask(id))
    }
  return (
    <>
      <h3 style={isDone ? { textDecoration: "line-through" } : {}}>
        {description}
      </h3>
      <button onClick={handleClick}>{isDone? "Not done": "Done"}</button>
      <EditTask id={id} description={description}/>
    </>
  );
};

export default Task;
