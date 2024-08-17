import request from "@/request";

export function postUserLogin(loginForm) {
    return request({
        url: '/user/login',
        method: 'post',
        data: loginForm
    })
}