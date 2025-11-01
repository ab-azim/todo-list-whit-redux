import { createSlice } from "@reduxjs/toolkit";

const initialState = { count: 0 };

const counterSlice = createSlice({

    name: 'counter',
    initialState,
    reducers: {

        increment: (state, actions) => {

            console.log(actions);


            // state.count = state.count + 1

            state.count = state.count + actions.payload
        },

        decrement: (state, actions) => {

            console.log(actions);


            // state.count = state.count - 1

            state.count = state.count - actions.payload
        }
    }
});

export default counterSlice.reducer

export const { increment, decrement } = counterSlice.actions