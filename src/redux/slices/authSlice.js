import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { json } from "zod"
import apiFetch from "../../usage/fetch.js"
export const loginAction = createAsyncThunk("users/login", async (userData, { _ ,rejectWithValue }) => {
    try {
        const res = await apiFetch('/api/v1/auth/login', {
            headers: {
                'Content-Type': 'application/json',
            },
            method: "POST",
            body: JSON.stringify(userData),
        })
        if (!res.ok) {
            const errorData = await res.json();
            console.log("SERVER ERROR:", errorData);
            return rejectWithValue(errorData.message)
        }
        const resData = await res.json()
        if (resData.data?.token) {
            localStorage.setItem("token", resData.data.token)
        }
        return resData.data.user
    } catch (error) {
        return rejectWithValue(error.message)
    }
})
export const logoutAction = createAsyncThunk("users/logout", async (_,{ rejectWithValue }) => {
    try {
        const res = await apiFetch('/api/v1/auth/logout', {
            headers: {
                'Content-Type': 'application/json',
            },
            method: "POST",
        })
        if (!res.ok) {
            const errorData = await res.json();
            console.log("SERVER ERROR:", errorData);
            return rejectWithValue(errorData.message)
        }
        const resData = await res.json()
        return resData.data
    } catch (error) {
        return rejectWithValue(error.message)
    }
})
const authSlice = createSlice({
    name: "users",
    initialState: { currentUser: localStorage.getItem("token") ? JSON.parse(localStorage.getItem("user")) : null, error: null, isLoading: true },
    extraReducers: (builder) => {
        builder.addCase(loginAction.fulfilled, (state, action) => {
            state.currentUser = action.payload
            localStorage.setItem("user", JSON.stringify(action.payload))
            state.isLoading = false
        }),
            builder.addCase(loginAction.pending, (state, action) => {
                state.isLoading = true
            }),
            builder.addCase(loginAction.rejected, (state, action) => {
                state.error = action.payload
                state.isLoading = false
            }),
            builder.addCase(logoutAction.fulfilled, (state, action) => {
                state.currentUser = null
                localStorage.removeItem("user")
                localStorage.removeItem("token")         
                state.isLoading = false
                console.log("happend")
            }),
            builder.addCase(logoutAction.pending, (state, action) => {
                state.isLoading = true
            }),
            builder.addCase(logoutAction.rejected, (state, action) => {
                state.error = action.payload
                state.isLoading = false
            })
    }
})
export default authSlice.reducer