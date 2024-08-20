<template>
  <!--  <div class="home">-->
  <!--    <img alt="Vue logo" src="../assets/logo.png" />-->
  <!--    <HelloWorld msg="Welcome to Your Vue.js + TypeScript App" />-->
  <!--  </div>-->
  <div class="main-body">
    <div class="article-main">
      <div class="submit-article">
        {{ store.state.user?.loginUser }}
      </div>
      <div class="article-body"></div>
    </div>
    <div class="hot-search-body"></div>
  </div>
</template>
<style>
.submit-article {
  width: 800px;
  height: 180px;
  margin-top: 30px;
  background: #ffffff;
  border-radius: 12px; /* 圆角的半径，可以根据需要调整 */
}

@media screen and (max-width: 1200px) {
  .article-body {
    margin-left: 0; /* 左对齐 */
  }
}

.article-body {
  width: 800px;
  height: 580px;
  margin-top: 30px;
  background: #ffffff;
  border-radius: 12px; /* 圆角的半径，可以根据需要调整 */
}

.main-body {
  display: flex;
}
.article-main {
}
.hot-search-body {
  width: 260px;
  height: 420px;
  margin-left: 50px;
  margin-top: 30px;
  background: #ffffff;
  border-radius: 8px; /* 圆角的半径，可以根据需要调整 */
}
</style>
<script setup>
import { useStore } from "vuex"; // @ is an alias to /src
const store = useStore();
</script>
