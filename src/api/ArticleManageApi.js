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

export function publishDraftArticle(id) {
  return request({
    url: `/article/manage/publishDraft/${id}`,
    method: "put",
  });
}

export function unpulishArticle(id) {
  return request({
    url: `/article/manage/unpublish/${id}`,
    method: "put",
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

export function getArticleSubmitVoById(id) {
  return request({
    url: `/article/manage/submit/${id}`,
    method: "get",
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

export function deleteArticleApi(id) {
  return request({
    url: `/article/manage/${id}`,
    method: "delete",
  });
}
