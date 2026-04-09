import axios from 'axios';

const BASE_URL = 'http://localhost:8000';

axios.post(`${BASE_URL}/api`, {
    a: 5,
    b: 6
})