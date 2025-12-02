import axios from 'axios';

const API_URL = 'http://localhost:8080/api/resumes';

export const saveResume = (resumeData) => {
    return axios.post(API_URL, resumeData);
};

export const getAllResumes = () => {
    return axios.get(API_URL);
};

export const getResume = (id) => {
    return axios.get(`${API_URL}/${id}`);
};

export const downloadPdf = (id) => {
    return axios.get(`${API_URL}/${id}/pdf`, {
        responseType: 'blob', // Important for handling binary data
    });
};
