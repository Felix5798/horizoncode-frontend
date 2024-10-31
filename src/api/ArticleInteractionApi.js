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

export function likeComment(commentId) {
  return request({
    url: `/interaction/like/comment/${commentId}`,
    method: "POST",
  });
}

export function unLikeComment(commentId) {
  return request({
    url: `/interaction/unlike/comment/${commentId}`,
    method: "POST",
  });
}

export function likeReply(replyId) {
  return request({
    url: `/interaction/like/reply/${replyId}`,
    method: "POST",
  });
}

export function unLikeReply(replyId) {
  return request({
    url: `/interaction/unlike/reply/${replyId}`,
    method: "POST",
  });
}

export function publishCommentApi(commentDto) {
  return request({
    url: `/interaction/comment`,
    method: "post",
    data: commentDto,
  });
}

export function deleteCommentApi(deleteCommentDto) {
  return request({
    url: `/interaction/comment`,
    method: "delete",
    data: deleteCommentDto,
  });
}

export function getCommentApi(id) {
  return request({
    url: `/interaction/comment/${id}`,
    method: "get",
  });
}

export function publishReplyApi(replyDto) {
  return request({
    url: `/interaction/reply`,
    method: "post",
    data: replyDto,
  });
}

export function deleteReplyApi(deleteReplyDto) {
  return request({
    url: `/interaction/reply`,
    method: "delete",
    data: deleteReplyDto,
  });
}
