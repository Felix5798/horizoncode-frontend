import request from "@/request";

export function getUserInfo() {
  return request({
    url: "/user/info",
    method: "get",
    requestType: "silent",
  });
}

export function updateUserAvatar(avatarUrl) {
  return request({
    url: "/user/info/avatar",
    method: "put",
    params: { avatarUrl: avatarUrl },
  });
}
