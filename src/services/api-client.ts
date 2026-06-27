import axios from 'axios';


export default axios.create({
    baseURL:'https://api.rawg.io/api',
    params:{
        key: '089579bb53cd4364b1b3802d1a170d39'
    }
})