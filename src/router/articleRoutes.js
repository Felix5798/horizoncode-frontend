import ArticleView from "@/views/ContentViews/ArticleView.vue";

export const articleRoutes = [
  {
    path: "/article/:id",
    name: "文章页面",
    component: ArticleView,
  },
];
