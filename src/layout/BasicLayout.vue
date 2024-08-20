<template>
  <div class="mainApp">
    <a-layout class="full-container">
      <a-layout-header class="header">
        <global-header> </global-header>
      </a-layout-header>
      <a-layout-content class="content">
        <router-view />
      </a-layout-content>
      <a-layout-footer class="footer"> horizoncode编程社区 </a-layout-footer>
    </a-layout>
  </div>
</template>

<style scoped>
#basicLayout {
}

.mainApp {
  width: 100vw; /* 视口宽度的100% */
  height: 100vh; /* 视口高度的100% */
  overflow-x: auto;

  max-width: 100%;
}

.full-container {
  width: 100vw;
  max-width: 100%;
}

.header {
  width: 100%;
  border-bottom: 1px solid #bdbdbd; /* 2px 灰色边框 */
  padding-bottom: 5px;
}

.content {
  width: 100%;

  height: 500px;
  text-align: center;
  display: flex;
  justify-content: center;
  flex: 1;
}

.footer {
  padding: 16px;

  bottom: 0;
  left: 0;
  right: 0;
  text-align: center;
}

@media screen and (max-width: 1000px) {
  .content {
    margin-left: 15px;
    display: flex !important;
    justify-content: flex-start !important;
    align-items: flex-start !important;
  }
}
</style>
<script setup>
import GlobalHeader from "@/components/GlobalHeader.vue";
</script>
