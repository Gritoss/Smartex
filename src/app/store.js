import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/user/userSlice.js";
import expenseReducer from "../features/expense/expenseSlice.js";

export const store =configureStore({
    reducer:{
        user : userReducer,
        expenses : expenseReducer,
    },
});