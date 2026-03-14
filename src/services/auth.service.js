import api from './api';

const login = async (email, password) => {
    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);
    const response = await api.post('/task-login', formData);
    if (response.data.user && response.data.token) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('token', response.data.token);
    }
    return response.data;
};

const register = async (userData) => {
    const response = await api.post('/register', userData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    if (response.data.data && response.data.data.user && response.data.data.token) {
        localStorage.setItem('user', JSON.stringify(response.data.data.user));
        localStorage.setItem('token', response.data.data.token);
    }
    return response.data;
};

const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
};

const authService = {
    login,
    register,
    logout,
};

export default authService;
