import request from "@/request";

export function postProblem(problemForm) {
  return request({
    url: "/problem/manage",
    method: "post",
    data: problemForm,
  });
}

export function getProblemManageList(problemDto) {
  return request({
    url: "/problem/manage/list",
    method: "get",
    params: {
      currentPage: problemDto.currentPage,
      pageSize: problemDto.pageSize,
    },
  });
}

export function deleteProblemApi(id) {
  return request({
    url: `/problem/manage/${id}`,
    method: "delete",
  });
}

export function getProblemManageVo(id) {
  return request({
    url: `/problem/manage/${id}`,
    method: "get",
  });
}

export function updateProblem(problemForm) {
  return request({
    url: "/problem/manage",
    method: "put",
    data: problemForm,
  });
}
