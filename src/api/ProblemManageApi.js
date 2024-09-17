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

export function deleteProblemApi(problemId) {
  return request({
    url: "/problem/manage",
    method: "delete",
    params: {
      problemId: problemId,
    },
  });
}

export function getProblemManageVo(problemId) {
  return request({
    url: "/problem/manage",
    method: "get",
    params: {
      problemId: problemId,
    },
  });
}

export function updateProblem(problemForm) {
  return request({
    url: "/problem/manage",
    method: "put",
    data: problemForm,
  });
}
