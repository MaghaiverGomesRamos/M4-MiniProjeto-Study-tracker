import axios from "axios"

export const api = axios.create({
  baseURL: "https://api-study-tracker-1.onrender.com/"
})