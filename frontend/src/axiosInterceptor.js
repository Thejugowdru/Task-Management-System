
import axios from "axios";

const baseURL = import.meta.env.VITE_BACKEND_BASE_API;

const axiosInstance = axios.create({
    baseURL: baseURL,
});

// Prevent multiple simultaneous refresh requests
let refreshPromise = null;


// ==============================
// Request Interceptor
// ==============================
axiosInstance.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem("accessToken");

        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);


// ==============================
// Response Interceptor
// ==============================

axiosInstance.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        if ( error.response?.status === 401 && originalRequest && !originalRequest._retry) {
            originalRequest._retry = true;

            const refreshToken = localStorage.getItem("refreshToken");
            // No refresh token available
            if (!refreshToken) {
                logout();
                return Promise.reject(error);
            }

            try {
                // Reuse an existing refresh request
                if (!refreshPromise) {
                    refreshPromise = axios.post(`${baseURL}accounts/refresh/`,{refresh: refreshToken}
                    ).finally(() => {
                        refreshPromise = null;
                    });
                }

                const response = await refreshPromise;

                const newAccessToken = response.data.access;
                const newRefreshToken = response.data.refresh;

                // Handle refresh-token rotation
                const updatedRefreshToken = newRefreshToken || refreshToken;


                // Update localStorage
                localStorage.setItem("accessToken", newAccessToken);
                localStorage.setItem("refreshToken", updatedRefreshToken);


                // Update original request headers
                originalRequest.headers.Authorization =`Bearer ${newAccessToken}`;


                // Update logout request body
                if ( originalRequest.url?.includes("accounts/logout/")) {
                    originalRequest.data = {refresh: updatedRefreshToken};
                }

                // Retry original request
                return axiosInstance(originalRequest);

            } catch (refreshError) {

                logout();

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);


// ==============================
// Logout Helper
// ==============================

export const logout = () => {

    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    window.location.href = "/login";
};


export default axiosInstance;
