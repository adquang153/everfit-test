import axios from "axios";
import { API_BASE_URL, USERNAME_KEY } from "~/config/constants";

const apiInstance = axios.create({
  baseURL: [API_BASE_URL, 'api'].join('/'),
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiInstance.interceptors.request.use((config) => {
  if (typeof localStorage !== "undefined") {
    const username = localStorage.getItem(USERNAME_KEY);

    if (username) {
      config.headers["username"] = username;
    }
  }
  return config;
});

export default apiInstance;
