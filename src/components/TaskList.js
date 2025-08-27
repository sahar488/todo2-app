import { useSelector } from 'react-redux';
import Task from './Task';   
   
   
   const TaskList = () => {
  const myTasks = useSelector((state) => state.tasks);

  return (
    <>
      {myTasks.length > 0 ? (
        myTasks.map((el) => <Task {...el} key={el.id} />)
      ) : (
        <p>No tasks yet...</p>
      )}
    </>
  );
};
export default TaskList;