import axios from "axios";

export default axios.create({
  baseURL: "http://10.1.9.133:8080",
  headers: {
    "Content-Type": "application/json",
  },
});