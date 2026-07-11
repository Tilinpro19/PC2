import {useState} from "react";
import type { AxiosError, AxiosInstance } from "axios";
import axios from "axios";
import constants from "../components/common/constants";
import { useAuth } from "../components/auth/useAuth";
export const useAxiosForApi = (): [AxiosInstance] => {
const auth = useAuth();
if (!auth.token) {
throw new Error("No auth token available. This hook cannot be used outside of an authenticated context.");
}
const instance = axios.create({ baseURL: constants.API_HOST, headers: { Authorization: "Bearer " + auth.token } });
return [instance,];
};



export const useLocalStorage = (keyName: string, defaultValue: string): [string, (value: string) => void] => {
const [storedValue, setStoredValue] = useState(() => {
try {
// try to get the value
const value = window.localStorage.getItem(keyName);
if (value) {
return value;
} else {
window.localStorage.setItem(keyName, defaultValue);
return defaultValue;
}
} catch (err) {
return defaultValue;
}
});
const setValue = (newValue: string) => {
try {
window.localStorage.setItem(keyName, newValue);
} catch (err) {
console.log(err);
}
setStoredValue(newValue);
};
return [storedValue, setValue];
};

api.interceptors.request.use(
(config: InternalAxiosRequestConfig) => {
// Obtener el token guardado en localStorage
const token = localStorage.getItem('token');
// Si existe un token, agregarlo al header Authorization
if (token && config.headers) {
config.headers.Authorization = `Bearer ${token}`;
}
return config;
},
(error: AxiosError) => {
return Promise.reject(error);
}
);
api.interceptors.response.use(
(response: any) => response,
(error: AxiosError<ApiError>) => {
// Si el servidor responde con 401 (No autorizado)
if (error.response?.status === 401) {
// Limpiar datos de sesión
localStorage.removeItem('token');
localStorage.removeItem('user');
// Redirigir al login
window.location.href = '/login';
}
return Promise.reject(error);
}
);
