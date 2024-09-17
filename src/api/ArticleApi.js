import request from "@/request";
export function getAllChannels() {
  return request({
    url: "/article/channel",
    method: "get",
  });
}
export function articleLoad(articleHomeDto) {
  return request({
    url: "/article/load",
    method: "post",
    data: articleHomeDto,
  });
}
export function articleLoadMore(articleHomeDto) {
  return request({
    url: "/article/loadmore",
    method: "post",
    data: articleHomeDto,
  });
}
