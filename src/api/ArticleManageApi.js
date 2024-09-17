import request from "@/request";
export function postArticleManagePublish(articleForm) {
  return request({
    url: "/article/manage/publish",
    method: "post",
    data: articleForm,
  });
}

export function postArticleManageDraft(articleForm) {
  return request({
    url: "/article/manage/draft",
    method: "post",
    data: articleForm,
  });
}

export function publishDraftArticle(articleId) {
  return request({
    url: "/article/manage/publishDraft",
    method: "put",
    params: {
      articleId: articleId,
    },
  });
}

export function unpulishArticle(articleId) {
  return request({
    url: "/article/manage/unpublish",
    method: "put",
    params: {
      articleId: articleId,
    },
  });
}

export function getArticleManageList(currentPage, pageSize) {
  return request({
    url: "/article/manage",
    method: "get",
    params: {
      currentPage: currentPage,
      pageSize: pageSize,
    },
  });
}

export function getArticleById(articleId) {
  return request({
    url: "/article/listById",
    method: "get",
    params: { id: articleId },
  });
}

export function getArticleSubmitVoById(articleId) {
  return request({
    url: "/article/manage/submit",
    method: "get",
    params: { articleId: articleId },
  });
}

export function updateDraftArticle(articleUpdateDto) {
  return request({
    url: "/article/manage/update/draft",
    method: "put",
    data: articleUpdateDto,
  });
}

export function updatePublishArticle(articleUpdateDto) {
  return request({
    url: "/article/manage/update/publish",
    method: "put",
    data: articleUpdateDto,
  });
}

export function deleteArticleApi(articleId) {
  return request({
    url: "/article/manage",
    method: "delete",
    params: { articleId: articleId },
  });
}
