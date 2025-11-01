import { createSlice } from "@reduxjs/toolkit";

type ITask = {
    id: number;
    task: string;
}

const initialState: ITask[] = [];


const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {

        addTask: (state, actions) => {
            state.push(
                {
                    id: state.length + 1,
                    task: actions.payload,
                }
            )
        },

        deleteTask: (state, actions) => {

            const findIndexTodo = state.findIndex(todo => todo.id == actions.payload);

            state.splice(findIndexTodo, 1)

            // console.log(findIndexTodo);
        },

        updateTask: (state, actions) => {

            const findIndexTodo = state.findIndex(todo => todo.id == actions.payload.id);
            state[findIndexTodo].task = actions.payload.task
        }
    }
});

export default todoSlice.reducer
export const { addTask, deleteTask, updateTask } = todoSlice.actions