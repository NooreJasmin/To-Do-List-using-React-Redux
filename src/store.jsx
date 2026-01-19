import { createStore } from 'redux';

const ADD_TASK = 'ADD_TASK';
const DELETE_TASK = 'DELETE_TASK';

export const addTask = (data) => ({
  type: ADD_TASK,
  payload: { id: Date.now(), name: data },
});

export const deleteTask = (id) => ({
  type: DELETE_TASK,
  payload: id,
});

const initialState = {
  tasks: [],
};

const TaskReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };
    case DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    default:
      return state;
  }
};

export const store = createStore(TaskReducer);