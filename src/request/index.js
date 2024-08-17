import axios from 'axios'
import store from '@/store'
import {getToken} from '@/request/token'

const service = axios.create({
    baseURL: "http://localhost:10010",
    timeout: 10000
})

//request拦截器
service.interceptors.request.use(config => {

    config.headers['token'] = getToken()

    return config
}, error => {

    console.log("客户端异常")
    Promise.reject(error)
})

// respone拦截器
service.interceptors.response.use(
    response => {

        //全局统一处理 Session超时
        if (response.headers['session_time_out'] == 'timeout') {
            store.dispatch('fedLogOut')
        }
        console.log("response.data");
        console.log(response.data);
        const res = response.data;
        return response;
    },
    error => {
        console.log("捕获到异常了哈哈哈")
        //return Promise.reject('error')
    })

export default service