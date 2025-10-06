import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
// Async thunk for logout
export const logoutThunk = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("http://localhost:6789/api/v1/auth/logout", {
        withCredentials: true,
      });
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err?.response?.data?.message || "Có lỗi xảy ra");
    }
  }
);

export const login = createAsyncThunk(
  "auth/login",
  async (payload: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const res = await axios.post(
        "http://localhost:6789/api/v1/auth/login",
        payload,
        { withCredentials: true }
      );
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err?.response?.data?.message || "Có lỗi xảy ra");
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async (
    payload: { email: string; password: string; name: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await axios.post(
        "http://localhost:6789/api/v1/auth/register",
        payload,
        { withCredentials: true }
      );
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err?.response?.data?.message || "Có lỗi xảy ra");
    }
  }
);

interface AuthState {
  loading: boolean;
  error: string;
  message: string;
  user: any;
}

const initialState: AuthState = {
  loading: false,
  error: "",
  message: "",
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = "";
        state.message = "";
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload?.message || "Đăng nhập thành công!";
        state.user = action.payload?.user || null;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = "";
        state.message = "";
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload?.message || "Đăng ký thành công!";
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(logoutThunk.pending, (state) => {
        state.loading = true;
        state.error = "";
        state.message = "";
      })
      .addCase(logoutThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = null;
        state.message = action.payload?.message || "Đăng xuất thành công!";
      })
      .addCase(logoutThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.user = null;
      });
  },
});

export default authSlice.reducer;
