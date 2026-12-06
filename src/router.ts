import { createRouter, createWebHistory } from "vue-router";
import { routes } from "vue-router/auto-routes";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

router.afterEach((to) => {
  const name = to.name?.toString();
  document.title = `${name} | Rig'n'Roll Map`;
});

export default router;
