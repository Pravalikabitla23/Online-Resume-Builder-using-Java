import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

export const saveResume = (resumeData) => {
    return axios.post(`${API_URL}/resumes`, resumeData);
};

export const getAllResumes = (userId) => {
    return axios.get(`${API_URL}/resumes?userId=${userId}`);
};

export const getResume = (id) => {
    return axios.get(`${API_URL}/resumes/${id}`);
};

export const deleteResume = (id) => {
    return axios.delete(`${API_URL}/resumes/${id}`);
};

export const login = (credentials) => {
    return axios.post(`${API_URL}/auth/login`, credentials);
};

export const signup = (userData) => {
    return axios.post(`${API_URL}/auth/signup`, userData);
};

export const downloadPdf = (id) => {
    return axios.get(`${API_URL}/resumes/${id}/pdf`, {
        responseType: 'blob',
    });
};
