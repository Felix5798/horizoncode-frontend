<script setup>
import { defineComponent, ref } from "vue";
import { Message } from "@arco-design/web-vue";
import {
  IconCaretRight,
  IconCaretLeft,
  IconHome,
  IconCalendar,
} from "@arco-design/web-vue/es/icon";
import SideNavigationBar from "@/components/SideNavigationBar.vue";
</script>

<template>
  <div class="main">
    <div>
      <a-layout class="layout-demo">
        <SideNavigationBar> </SideNavigationBar>
        <a-layout-content class="content">
          <router-view />
        </a-layout-content>
      </a-layout>
    </div>
  </div>
</template>

<style scoped>
.content {
  margin-left: 30px;
  width: 1100px;
}

.main {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
}

@media screen and (max-width: 1450px) {
  .main {
    margin-left: 15px;
    display: flex !important;
    justify-content: flex-start !important;
    align-items: flex-start !important;
  }
}
</style>
