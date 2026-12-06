
import axios from "axios";

const api = axios.create({
  baseURL: "https://parkflow-tuig.onrender.com/api"
});

export default api;
