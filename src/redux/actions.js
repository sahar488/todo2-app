import { ADD_TASK, EDIT_TASK, TOGGLE_TASK, FILTER_TASKS } from "./actionTypes";

export const addTask = (newTask) => ({
  type: ADD_TASK,
  payload: newTask,
});

export const editTask = (id, updatedDescription) => ({
  type: EDIT_TASK,
  payload: { id, updatedDescription },
});

export const toggleTask = (id) => ({
  type: TOGGLE_TASK,
  payload: id,
});

export const filterTasks = (filter) => ({
  type: FILTER_TASKS,
  payload: filter, // "ALL" | "DONE" | "NOT_DONE"
});