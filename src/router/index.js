import { createRouter, createWebHistory } from "vue-router";
import { mainRoutes } from "@/router/mainRoutes";
import { adminRoutes } from "@/router/adminRoutes";
import { useStore } from "vuex";
import { problemRoutes } from "@/router/problemRoutes";
import { articleRoutes } from "@/router/articleRoutes";

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes: [...mainRoutes, ...adminRoutes, ...problemRoutes, ...articleRoutes],
});

router.beforeEach((to, from, next) => {
  const store = useStore();
  if (to.matched.some((record) => record.meta.requireLogin)) {
    // 需要登录才能访问
    if (store.state.user.userInfo == null) {
      next(false); // 阻止导航，保持在当前页面
    } else {
      next(); // 已登录，允许进入
    }
  } else {
    next(); // 不需要登录的页面，允许进入
  }
});

export default router;
