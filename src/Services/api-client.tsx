import axios from 'axios';

export default axios.create({
    baseURL:'https://api.rawg.io/api',
    params:{
        key:'0d81c8c85eaa4e5289677be4916cfb01'
    }
})