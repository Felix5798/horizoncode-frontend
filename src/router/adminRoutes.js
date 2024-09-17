import SiderLayout from "@/layout/SiderLayout.vue";
import PublishProblemView from "@/views/publishViews/PublishProblemView.vue";
import ManageProblemView from "@/views/ContentViews/ManageProblemView.vue";
import MyJudgeRecordView from "@/views/problemViews/MyJudgeRecordView.vue";
import ProblemAnalyse from "@/views/problemViews/ProblemAnalyseView.vue";
import ProblemAnalyseView from "@/views/problemViews/ProblemAnalyseView.vue";
import PublishArticleView from "@/views/publishViews/PublishArticleView.vue";
import ManageArticleView from "@/views/ContentViews/ManageArticleView.vue";
import ProfileView from "@/views/userViews/ProfileView.vue";

export const adminRoutes = [
  {
    path: "/admin",
    name: "管理",
    component: SiderLayout,
    meta: { stop: true },
    children: [
      {
        path: "publish/article",
        component: PublishArticleView,
        meta: { requireLogin: true, exact: true },
      },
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
        path: "edit/problem/:id",
        component: PublishProblemView,
        meta: { requireLogin: true, exact: true },
      },
      {
        path: "manage/article",
        component: ManageArticleView,
        meta: { requireLogin: true },
      },
      {
        path: "edit/article/:id",
        component: PublishArticleView,
        meta: { requireLogin: true },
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
      {
        path: "user/profile",
        component: ProfileView,
        meta: { requireLogin: true, exact: true },
      },
    ],
  },
];
