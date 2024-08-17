<template>
  <div  class="mainApp">
    <a-layout>
      <a-layout-header class="header">
        <global-header>

        </global-header>
      </a-layout-header>
      <a-layout-content class="content">
        <router-view />
      </a-layout-content>
      <a-layout-footer class="footer">
          bitcode编程社区 by小镇空巷
      </a-layout-footer>
    </a-layout>
  </div>
</template>

<style scoped>
#basicLayout {

}

.mainApp{
  background-color: red ;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
}

.header {
  background: #ffffff;
}

.content {
  width: 100%;
  background: linear-gradient(to bottom, #ededed, #f3f3f3);
  height: 500px;
  text-align: center;
  display: flex;
  justify-content: center;
  flex: 1;
}

.footer {
  background: #f3f3f3;
  padding:16px;
  bottom: 0;
  left: 0;
  right: 0;
  text-align: center;
}
</style>
<script setup>
import GlobalHeader from "@/components/GlobalHeader.vue";
</script>