<script setup>
import { IconCalendar } from "@arco-design/web-vue/es/icon";
import router from "@/router";
import { ref, watchEffect } from "vue";
import { useRoute } from "vue-router";

const publishProblem = () => {
  console.log("跳转到发布题目页面");
  router.push("/admin/publish/problem");
};

const manageProblem = () => {
  console.log("跳转到管理题目页面");
  router.push("/admin/manage/problem");
};
const route = useRoute();

const selectedKeys = ref([route.path]);
watchEffect(() => {
  console.log("检测到route.path改变");
  // 注意：这里假设你有一个逻辑来确定基于当前路由的 selectedKeys
  // 这里只是一个简单的示例，直接将路由的 path 作为 selectedKeys
  selectedKeys.value = [route.path];
  if (route.path.includes("/admin/manage/problem")) {
    selectedKeys.value = ["/admin/manage/problem"];
  }
  console.log(selectedKeys.value);
});

const updateSelectedKeys = () => {
  selectedKeys.value = ref([route.path]);
};

const submitRecord = () => {
  router.push("/admin/problem/record");
};

const analyseProblem = () => {
  router.push("/admin/problem/analyse");
};

console.log();
</script>

<template>
  <a-layout-sider hide-trigger class="sider">
    <div class="logo" />
    <a-menu
      :defaultOpenKeys="['1', '2', '3', '4']"
      v-model:selected-keys="selectedKeys"
    >
      <a-sub-menu key="1">
        <template #title>
          <span><IconCalendar />发布内容</span>
        </template>
        <a-menu-item key="1_1">发布文章</a-menu-item>
        <a-menu-item key="1_2">发布动态</a-menu-item>
        <a-menu-item key="/admin/publish/problem" @click="publishProblem"
          >发布题目</a-menu-item
        >
      </a-sub-menu>
      <a-sub-menu key="2">
        <template #title>
          <span><IconCalendar />内容中心</span>
        </template>
        <a-menu-item key="2_1">我的文章</a-menu-item>
        <a-menu-item key="/admin/manage/problem" @click="manageProblem"
          >我的题目</a-menu-item
        >
        <a-menu-item key="2_3">我的题解</a-menu-item>
      </a-sub-menu>
      <a-sub-menu key="3">
        <template #title>
          <span><IconCalendar />做题分析</span>
        </template>
        <a-menu-item key="/admin/problem/record" @click="submitRecord"
          >我的提交</a-menu-item
        >
        <a-menu-item key="/admin/problem/analyse" @click="analyseProblem"
          >数据分析</a-menu-item
        >
      </a-sub-menu>
      <a-sub-menu key="4">
        <template #title>
          <span><IconCalendar />账号中心</span>
        </template>
        <a-menu-item key="4_1">个人资料</a-menu-item>
        <a-menu-item key="4_2">账号安全</a-menu-item>
        <a-menu-item key="4_3">隐私安全</a-menu-item>
      </a-sub-menu>
    </a-menu>
  </a-layout-sider>
</template>

<style scoped>
.sider {
  margin-top: 14px;
  height: 670px;
  width: 200px;
}
</style>
