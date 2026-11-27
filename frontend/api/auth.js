import api from "./axios";

export const registerUser = async (data) => {
  // Axios converts the object to a JSON string automatically (no JSON.stringify needed):
  const res = await api.post("/register", data);
  return res.data; // { user, token }
};

export const loginUser = async (data) => {
  const res = await api.post("/login", data);
  return res.data; // { user, token }
};

export const logoutUser = async () => {
  await api.post("/logout");
};
