import request from "@/request";

export function judgeResultPoll(judgeId) {
  return request({
    url: "/problem/judgeResult",
    method: "get",
    params: {
      judgeId: judgeId,
    },
  });
}
