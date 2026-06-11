import axios from 'axios';

const axiosApi = axios.create({
  baseURL: 'https://homework-65-30970-default-rtdb.europe-west1.firebasedatabase.app/',
});

export default axiosApi;