<template>
  <!--  <div class="home">-->
  <!--    <img alt="Vue logo" src="../assets/logo.png" />-->
  <!--    <HelloWorld msg="Welcome to Your Vue.js + TypeScript App" />-->
  <!--  </div>-->
  <div class="home">
    <MonacoEditor />
  </div>
</template>

<script setup>
import { defineComponent } from "vue";
import MonacoEditor from "@/components/MonacoEditor.vue";
</script>
