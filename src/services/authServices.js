import axiosInstance from "./axiosConfig";


const authService = {
    login: async (email, password) => {
        try {
            const response = await axiosInstance.post('/admin/login', { email, password });
            return response?.data;
        } catch (error) {
            throw error;
        }
    },


    logout: async () => {
        try {
            const response = await axiosInstance.post('/admin/logout');
            return response.data;
        } catch (error) {
            throw error;
        }
    },
};

export default authService;