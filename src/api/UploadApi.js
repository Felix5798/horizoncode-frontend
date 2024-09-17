import request from "@/request";
export function uploadApi(file) {
  return request({
    url: "/user/upload",
    method: "post",
    data: file,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}
