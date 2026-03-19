import axios from "axios";

let activeRequests = 0;

// Simple event system
const listeners: ((loading: boolean) => void)[] = [];

export const subscribeLoader = (cb: (loading: boolean) => void) => {
  listeners.push(cb);
};

const notify = () => {
  const isLoading = activeRequests > 0;
  listeners.forEach((cb) => cb(isLoading));
};

const httpService = axios.create({
  baseURL: "http://localhost:8080",
});

// Request interceptor
httpService.interceptors.request.use((config) => {
  activeRequests++;
  notify();
  return config;
});

// Response interceptor
httpService.interceptors.response.use(
  (response) => {
    activeRequests--;
    notify();
    return response;
  },
  (error) => {
    activeRequests--;
    notify();
    return Promise.reject(error);
  }
);

export default httpService;