import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

type  User = {
  name: string,
  email: string,
  phone: string,
  password: string,
}

interface AuthState {
  user: User | null;
  userToken: string | null;
  adminToken: string | null;
}

const initialState: AuthState = {
  user: null,
  userToken: localStorage.getItem("userToken"),
  adminToken: localStorage.getItem("adminToken")
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUserCredentials: (state, action: PayloadAction<any>) => {
      state.user = action.payload; // backend returns user info directly in payload
      state.userToken = action.payload.token;
      localStorage.setItem("userToken", action.payload.token);
    },
    setAdminCredentials: (state, action: PayloadAction<any>) => {
      state.adminToken = action.payload.token;
      localStorage.setItem("adminToken", action.payload.token);
    },
    logoutUser: (state) => {
      state.user = null;
      state.userToken = null;
      localStorage.removeItem("userToken");
    },
    logoutAdmin: (state) => {
      state.adminToken = null;
      localStorage.removeItem("adminToken");
    }
  }
});

export const { setUserCredentials, setAdminCredentials, logoutUser, logoutAdmin } = authSlice.actions;
export default authSlice.reducer;