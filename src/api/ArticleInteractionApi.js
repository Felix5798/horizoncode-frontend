import request from "@/request";
export function likeArticle(articleId) {
  return request({
    url: `/interaction/like/article/${articleId}`,
    method: "POST",
  });
}

export function unlikeArticle(articleId) {
  return request({
    url: `/interaction/unlike/article/${articleId}`,
    method: "POST",
  });
}

export function collectArticle(articleId) {
  return request({
    url: `/interaction/collect/article/${articleId}`,
    method: "POST",
  });
}

export function unCollectArticle(articleId) {
  return request({
    url: `/interaction/uncollect/article/${articleId}`,
    method: "POST",
  });
}
