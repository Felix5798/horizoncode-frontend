import { createApp } from "vue";
import App from "./App.vue";
import router from "./router/index.js";
import ArcoVue from "@arco-design/web-vue";
import "@arco-design/web-vue/dist/arco.css";
import ArcoVueIcon from "@arco-design/web-vue/es/icon";
import store from "@/store/index.js";
import "@icon-park/vue-next/styles/index.css";
import { Message } from "@arco-design/web-vue";
import VMdEditor from "@kangc/v-md-editor";
import "@kangc/v-md-editor/lib/style/base-editor.css";

// Prism
import Prism from "prismjs";
// highlight code
import "prismjs/components/prism-json";

import VMdPreview from "@kangc/v-md-editor/lib/preview";
import "@kangc/v-md-editor/lib/style/preview.css";
import vuepressTheme from "@kangc/v-md-editor/lib/theme/vuepress";
import "@kangc/v-md-editor/lib/theme/style/vuepress.css";
import "quill/dist/quill.core.css";
import "quill/dist/quill.snow.css";
import "quill/dist/quill.bubble.css";
import VueQuillEditor from "vue-quill-editor/src";
import ElementPlus from "element-plus";
import InfiniteScroll from "vue-infinite-scroll";

VMdEditor.use(vuepressTheme, {
  Prism,
});

VMdPreview.use(vuepressTheme, {
  Prism,
});

const app = createApp(App);

app.config.errorHandler = (err, vm, info) => {
  // 处理错误
  console.error("捕获到Vue全局错误:", err);

  // 根据需要执行其他逻辑，比如发送错误报告
  // 例如: sendErrorToServer(err, info);
};

app
  .use(ArcoVue)
  .use(router)
  .use(ArcoVueIcon)
  .use(store)
  .use(Message)
  .use(VMdEditor)
  .use(VMdPreview)
  .use(VueQuillEditor)
  .use(ElementPlus)
  .use(InfiniteScroll)
  .mount("#app");
Message._context = App._context;
