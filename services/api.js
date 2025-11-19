import axios from 'axios';

const api = axios.create({
  baseURL: 'http://192.168.0.100:8080' // substitua pelo IP da sua máquina
});

export default api;
