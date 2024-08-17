import request from "@/request";

export function postProblem(problemForm) {
  return request({
    url: "/problem",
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
    url: "/problem",
    method: "delete",
    params: {
      problemId: problemId,
    },
  });
}
