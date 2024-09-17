import request from "@/request";

export function submitProblemApi(problemSubmitDto) {
  return request({
    url: "/problem/submit",
    method: "post",
    data: problemSubmitDto,
  });
}
