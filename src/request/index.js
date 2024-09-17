import axios from "axios";
import store from "@/store";
import { getToken } from "@/request/token";
import { Message } from "@arco-design/web-vue";
import accessEnum from "@/access/accessEnum";

const service = axios.create({
  baseURL: "http://localhost:10010",
  timeout: 1500,
});

//request拦截器
service.interceptors.request.use(
  (config) => {
    config.headers["token"] = getToken();
    return config;
  },
  (error) => {
    console.log("客户端异常");
    Promise.reject(error);
  }
);

// respone拦截器
service.interceptors.response.use(
  (response) => {
    //全局统一处理 Session超时
    if (response.headers["session_time_out"] == "timeout") {
      store.dispatch("fedLogOut");
    }
    return response;
  },
  (error) => {
    if (error.response.config.requestType === "silent") {
      return Promise.reject(error);
    }
    if (error.response) {
      // 处理 401 错误
      if (error.response.status === 401) {
        // 在这里处理用户未授权的情况
        Message.error("未登录或登录超时");
        const userInfo = { username: "未登录", userRole: accessEnum.NOT_LOGIN };
        store.commit("user/updateUserInfo", userInfo);
        //router.push("/");
        // 可以选择重定向到登录页
        // 只在当前不在登录页面时进行重定向
      } else if (error.response.status === 503) {
        Message.error("服务器繁忙");
      } else {
        Message.error("服务器异常");
      }
      console.log("捕获到异常了response", error.response);
    } else {
      Message.error("服务器异常");
      console.log("捕获到异常了", error.message);
    }
    //return Promise.reject('error')
  }
);

export default service;
