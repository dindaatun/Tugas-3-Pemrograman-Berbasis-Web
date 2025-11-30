// js/services/api.js
const API_URL = './data/dataBahanAjar.json';

const api = {
    async fetchData() {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return await response.json();
        } catch (error) {
            console.error('Error fetching data:', error);
            return null;
        }
    }
};