import { createRouter, createWebHashHistory } from "vue-router";
// @ts-ignore
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { getAccessToken } from "@/utils";

const routes = [
  {
    path: "/",
    name: "Index",
    component: () => import("@/pages/HomePage/index.vue"),
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("@/pages/LoginPage/index.vue"),
  },
  {
    path: "/home",
    name: "Home",
    component: () => import("@/pages/HomeLayout/index.vue"),
    children: [
      {
        path: '',
        name: 'TemplateDefault',
        component: () => import('@/pages/HomeLayout/pages/Template/index.vue'),
      },
      {
        path: 'template',
        name: 'Template',
        component: () => import('@/pages/HomeLayout/pages/Template/index.vue'),
      }
    ]
  },
  {
    path: "/404",
    name: "NotFound",
    component: () => import("@/pages/NotFound/index.vue"),
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404",
  },
];
const router = createRouter({
  history: createWebHashHistory(),
  routes,
});
// 路由白名单
const whiteList = ["/login", "/404"];

router.beforeEach(async (to, _, next) => {
  NProgress.start();
  
  const token = getAccessToken();
  const isWhitelisted = whiteList.includes(to.path);
  
  // 简化逻辑
  if (token) {
    // 已登录用户访问登录页，重定向到首页
    if (to.path === "/login") {
      next({ name: "Home" });
    } else if (to.path === '/') {
      next({ name: "Home" });
    } else {
      next();
    }
  } else {
    // 未登录用户只能访问白名单页面或首页
    if (isWhitelisted || to.path === '/') {
      next();
    } else {
      next({ name: "Login" });
    }
  }
  
  NProgress.done();
});
router.afterEach(() => {
  // 虚拟加载进度-结束
  NProgress.done();
});
export default router;
