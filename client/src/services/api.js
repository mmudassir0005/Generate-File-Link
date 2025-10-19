import axios from 'axios';

const API_URL = 'http://localhost:8000';
export const uploadFile = async(data) => {
    try {
        let response = await axios.post(`${API_URL}/upload`, data);
        return response.data;
    } catch (error) {
        console.error('Error while calling api', error.message);
        // Return null to make the failure explicit to callers instead of
        // letting them attempt to read fields from undefined.
        return null;
    }
}