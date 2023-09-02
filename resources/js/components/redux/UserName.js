import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
    name: "user_name",
    initialState: {
        user_name: ""
    },
    reducers: {
        ChangeUserName: (state, action) => {
            state.user_name = action.payload;
        },
        RemoveUserName: (state) => {
            state.user_name = "";
        },
    }
});

export const { ChangeUserName,RemoveUserName } = counterSlice.actions;

export default counterSlice.reducer;
