import axios from "axios";
import Cookies from "js-cookie";

const api = axios.create({
  baseURL: "https://api.freeapi.app/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = Cookies.get("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (err) => {
    return Promise.reject(err);
  }
);


api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = Cookies.get("refreshToken");
        if (!refreshToken) throw new Error("No refresh token found");

       
        const res = await axios.post(
          "https://api.freeapi.app/api/v1/users/refresh-token",
          {
            refreshToken,
          }
        );

        const newAccessToken = res.data.accessToken;

        Cookies.set("token", newAccessToken);
       
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        console.error("Token refresh failed:", refreshError);
        Cookies.remove("token");
        Cookies.remove("refreshToken");
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);




export const userServices = {
  register: async (data) => {
    const res = await api.post("/v1/users/register", data);
    return res.data;
  },
  login: async (data) => {
    const res = await api.post("/v1/users/login", data);

    const { accessToken, refreshToken } = res.data.data;

    Cookies.set("token", accessToken);
    Cookies.set("refreshToken", refreshToken); 

    return res.data;
  },
};
