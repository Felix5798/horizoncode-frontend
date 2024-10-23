import ArticleView from "@/views/ContentViews/ArticleView.vue";
import HomeView from "@/views/homeViews/HomeView.vue";

export const articleRoutes = [
  {
    path: "/article/:id",
    name: "文章页面",
    component: ArticleView,
  },
  {
    path: "/search/:content",
    name: "首页查询",
    component: HomeView,
    meta: { exact: true },
  },
];
