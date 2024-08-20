import SolveProblemView from "@/views/problemViews/SolveProblemView.vue";
import JudgeRecordView from "@/views/problemViews/JudgeRecordView.vue";

export const problemRoutes = [
  {
    path: "/problem/solve/:id",
    name: "做题页面",
    component: SolveProblemView,
  },
  {
    path: "/problem/record/:id",
    name: "评测页面",
    component: JudgeRecordView,
  },
];
