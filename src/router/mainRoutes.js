import HomeView from "../views/homeViews/HomeView.vue";
import InterviewView from "@/views/homeViews/InterviewView.vue";
import LearnView from "@/views/homeViews/LearnView.vue";
import ProblemView from "@/views/homeViews/ProblemView.vue";
export const mainRoutes = [
  {
    path: "/",
    name: "首页",
    component: HomeView,
    meta: { exact: true },
  },

  {
    path: "/problem",
    name: "题库",
    component: ProblemView,
    meta: { exact: true },
  },
  {
    path: "/interview",
    name: "面试",
    component: InterviewView,
    meta: { exact: true },
  },
  {
    path: "/learn",
    name: "学习",
    component: LearnView,
    meta: { exact: true },
  },
];
