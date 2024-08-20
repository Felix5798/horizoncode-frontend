import request from "@/request";

export function getAllTags() {
  return request({
    url: "/problem/getAllTags",
    method: "get",
  });
}
