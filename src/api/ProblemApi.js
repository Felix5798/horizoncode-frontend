import request from "@/request";

export function getAllTags() {
  return request({
    url: "/problem/getAllTags",
    method: "get",
  });
}

export function listRequiredProblem(selectProblemDto) {
  return request({
    url: "/problem/list",
    method: "post",
    data: selectProblemDto,
  });
}

export function getProblemById(problemId) {
  return request({
    url: "/problem/listById",
    method: "get",
    params: { id: problemId },
  });
}
