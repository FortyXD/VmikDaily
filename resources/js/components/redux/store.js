import { configureStore } from "@reduxjs/toolkit";
import UserName from "./UserName";
import Group from "./Group";

export default configureStore({
    reducer: {
        user: UserName,
        group:Group
    }
});
