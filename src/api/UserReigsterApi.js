import request from "@/request";

export function userRegisterApi(userRegisterDto) {
  return request({
    url: "/user/register",
    method: "post",
    data: userRegisterDto,
  });
}
