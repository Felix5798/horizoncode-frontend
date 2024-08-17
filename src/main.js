import { createApp } from "vue";
import App from "./App.vue";
import router from "./router/index.js";
import ArcoVue from "@arco-design/web-vue";
import "@arco-design/web-vue/dist/arco.css";
import ArcoVueIcon from '@arco-design/web-vue/es/icon';
import store from "@/store/index.js";
import '@icon-park/vue-next/styles/index.css';
import { Message } from '@arco-design/web-vue';
import VMdEditor from '@kangc/v-md-editor';
import '@kangc/v-md-editor/lib/style/base-editor.css';
import vuepressTheme from '@kangc/v-md-editor/lib/theme/vuepress.js';
import '@kangc/v-md-editor/lib/theme/style/vuepress.css';

// Prism
import Prism from 'prismjs';
// highlight code
import 'prismjs/components/prism-json';

VMdEditor.use(vuepressTheme, {
    Prism,
});

const app=createApp(App);

app.config.errorHandler = (err, vm, info) => {
    // 处理错误
    console.error('捕获到Vue全局错误:', err);

    // 根据需要执行其他逻辑，比如发送错误报告
    // 例如: sendErrorToServer(err, info);
};

//api代码生成
//openapi --input http://localhost:8081/v2/api-docs?group=1.0 --output ./generated --client xhr
//编译成js
//tsc

app.use(ArcoVue).use(router).use(ArcoVueIcon).use(store).use(Message).use(VMdEditor).mount("#app");
Message._context = App._context;
