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

export function getArticleById(articleId) {
  return request({
    url: "/article/view/listById",
    method: "get",
    params: { id: articleId },
  });
}

export function articleLoadMore(articleHomeDto) {
  return request({
    url: "/article/view/loadmore",
    method: "post",
    data: articleHomeDto,
  });
}
