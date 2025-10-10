import axios from "axios";

const API_URI = "http://localhost:5000/api/user";

export const login = async (credentials) => {
  return await axios.post(`${API_URI}/login`, credentials);
};

export const register = async (userData) => {
  return await axios.post(`${API_URI}/register`, userData);
};

export const getProfile = async () => {
  return await axios.get(`${API_URI}/profile`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};

export const getMessages = async () => {
  return await axios.get(`http://localhost:5000/api/message/my`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};

export const getAllMessages = async () => {
  return await axios.get(`http://localhost:5000/api/message`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};

export const sendReply = async (id, reply) => {
  return await axios.put(
    `http://localhost:5000/api/message/${id}/reply`,
    { reply },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const logout = () => {
  localStorage.removeItem("token");
};

export const updateRole = async (userId, newRole) => {
  return await axios.put(
    `http://localhost:5000/api/user/role/${userId}`,
    { newRole },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
    }
  );
};

export const getAllUsers = async () => {
  return axios.get("http://localhost:5000/api/user/all", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};
