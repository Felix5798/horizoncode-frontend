import request from "@/request";
export function getAllChannels() {
  return request({
    url: "/article/channel",
    method: "get",
  });
}
export function articleLoad(articleHomeDto) {
  return request({
    url: "/article/view/load",
    method: "post",
    data: articleHomeDto,
  });
}

export function getArticleById(id) {
  return request({
    url: `/article/view/listById/${id}`,
    method: "get",
  });
}

export function articleLoadMore(articleHomeDto) {
  return request({
    url: "/article/view/loadmore",
    method: "post",
    data: articleHomeDto,
  });
}

export function getHotSearchApi() {
  return request({
    url: `/article/hotsearch`,
    method: "get",
  });
}
