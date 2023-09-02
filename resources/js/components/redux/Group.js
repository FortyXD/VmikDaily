import { createSlice } from "@reduxjs/toolkit";

export const groupSlice = createSlice({
    name: "group",
    initialState: {
        group: ''
    },
    reducers: {
        SetGroup: (state, action) => {
            state.group = action.payload;
        },
        RemoveGroup: (state) => {
            state.group = '';
        }
    }
});

export const { SetGroup,RemoveGroup } = groupSlice.actions;

export default groupSlice.reducer;
