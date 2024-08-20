import SiderLayout from "@/layout/SiderLayout.vue";
import PublishProblemView from "@/views/PublishProblemView.vue";
import ManageProblemView from "@/views/ManageProblemView.vue";
import MyJudgeRecordView from "@/views/problemViews/MyJudgeRecordView.vue";
import ProblemAnalyse from "@/views/problemViews/ProblemAnalyseView.vue";
import ProblemAnalyseView from "@/views/problemViews/ProblemAnalyseView.vue";

export const adminRoutes = [
  {
    path: "/admin",
    name: "管理",
    component: SiderLayout,
    meta: { stop: true },
    children: [
      {
        path: "publish/problem",
        component: PublishProblemView,
        meta: { requireLogin: true, exact: true },
      },
      {
        path: "manage/problem",
        component: ManageProblemView,
        meta: { requireLogin: true },
      },
      {
        path: "manage/problem/:id",
        component: PublishProblemView,
        meta: { requireLogin: true, exact: true },
      },
      {
        path: "problem/record",
        component: MyJudgeRecordView,
        meta: { requireLogin: true, exact: true },
      },
      {
        path: "problem/analyse",
        component: ProblemAnalyseView,
        meta: { requireLogin: true, exact: true },
      },
    ],
  },
];
