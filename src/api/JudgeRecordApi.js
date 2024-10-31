import request from "@/request";

export function getJudgeRecordList(problemDto) {
  return request({
    url: "/problem/record/list",
    method: "get",
    params: {
      currentPage: problemDto.currentPage,
      pageSize: problemDto.pageSize,
    },
  });
}

export function getJudgeRecordVo(id) {
  return request({
    url: `/problem/record/${id}`,
    method: "get",
  });
}

export function getJudgeRecordAnalyse() {
  return request({
    url: `/problem/record/analyse`,
    method: "get",
  });
}
