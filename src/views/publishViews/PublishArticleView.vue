<script setup>
import { computed, onMounted, ref } from "vue";
import { Left } from "@icon-park/vue-next";
import { useRoute } from "vue-router";
import "quill/dist/quill.core.css";
import "quill/dist/quill.snow.css";
import "quill/dist/quill.bubble.css";
import {
  getArticleSubmitVoById,
  postArticleManageDraft,
  postArticleManagePublish,
  updateDraftArticle,
  updatePublishArticle,
} from "@/api/ArticleManageApi";
import { getAllChannels } from "@/api/ArticleApi";
import { Message } from "@arco-design/web-vue";
import router from "@/router";

const route = useRoute();

const form = ref({
  title: "",
  tags: [],
  content: "",
});

const editorOption = {
  placeholder: "请输入正文",
};

const allTags = ref([]);

const submit = () => {
  if (route.params.id != null) {
    var articleUpdateDto = {
      id: route.params.id,
      title: form.value.title,
      tags: form.value.tags,
      content: form.value.content,
    };
    updatePublishArticle(articleUpdateDto)
      .then((res) => {
        if (res.data.code === 200) {
          Message.success("修改成功");
          router.push("/admin/manage/article");
        } else {
          Message.error(res.data.errorMessage);
        }
      })
      .catch((err) => {
        Message.error(err);
      });
  } else {
    postArticleManagePublish(form.value)
      .then((res) => {
        if (res.data.code !== 200) {
          Message.error(res.data.errorMessage);
        } else {
          Message.success("发布成功,请耐心等待审核");
          router.push("/admin/manage/article");
        }
      })
      .catch((err) => {
        Message.error("服务器繁忙");
      });
    console.log(form.value);
  }
};

const save = () => {
  if (route.params.id != null) {
    var articleUpdateDto = {
      id: route.params.id,
      title: form.value.title,
      tags: form.value.tags,
      content: form.value.content,
    };
    updateDraftArticle(articleUpdateDto)
      .then((res) => {
        if (res.data.code === 200) {
          Message.success("修改成功");
          router.push("/admin/manage/article");
        } else {
          Message.error(res.data.errorMessage);
        }
      })
      .catch((err) => {
        Message.error(err);
      });
    console.log("修改成功", form.value);
  } else {
    postArticleManageDraft(form.value)
      .then((res) => {
        if (res.data.code !== 200) {
          Message.error(res.data.errorMessage);
        } else {
          Message.success("发布成功,请耐心等待审核");
          router.push("/admin/manage/article");
        }
      })
      .catch((err) => {
        Message.error("服务器繁忙");
      });
    console.log(form.value);
  }
};

// 内容改变事件
const onEditorChange = ({ quill, html, text }) => {
  form.value.content = html;
};

const returnButtonIsHovered = ref(false);
const ifShowReturnButton = computed(() => {
  if (route.params.id != null) {
    return true;
  }
  return false;
});

const getAllTags = () => {
  getAllChannels().then((res) => {
    if (res.data.code === 200) {
      allTags.value = res.data.data;
    }
  });
};

const problemManage = () => {
  router.push("/admin/manage/article");
};

getAllTags();

const getArticleVoById = () => {
  if (route.params.id != null) {
    console.log(route.params.id);
    getArticleSubmitVoById(route.params.id)
      .then((res) => {
        if (res.data.code === 200) {
          form.value = res.data.data;
          setEditorContent();
        } else {
          Message.error(res.data.errorMessage);
        }
      })
      .catch((err) => {
        Message.error(err.message);
      });
  }
};

const setEditorContent = () => {
  if (quillInstance.value) {
    quillInstance.value.clipboard.dangerouslyPasteHTML(0, form.value.content);
  }
};

//富文本编辑器实例
const quillInstance = ref(null);

getArticleVoById();

const onEditorReady = (editor) => {
  quillInstance.value = editor; // 获取 Quill 实例
};
</script>

<template>
  <div
    class="return-container"
    @mouseover="returnButtonIsHovered = true"
    @mouseleave="returnButtonIsHovered = false"
    v-if="ifShowReturnButton"
    @click="problemManage"
  >
    <left
      theme="outline"
      size="32"
      :style="{
        color: returnButtonIsHovered ? '#007BFF' : '#333',
        fontSize: '18px',
      }"
    />
    <label
      :style="{
        color: returnButtonIsHovered ? '#007BFF' : '#333',
        fontSize: '18px',
      }"
      >返回</label
    >
  </div>
  <div class="main-container">
    <div class="post-title">
      <a-space direction="vertical" size="large" fill>
        <a-input
          :style="{ width: '1000px', height: '50px', backgroundColor: 'white' }"
          placeholder="请输入标题"
          v-model="form.title"
          :max-length="64"
          allow-clear
          show-word-limit
        />
      </a-space>
      <div class="divider"></div>
      <a-form-item
        label="标签"
        extra="请选择标签"
        style="margin-top: 20px; margin-bottom: 10px"
        required
      >
        <a-select
          style="text-align: left"
          placeholder="请选择标签"
          multiple
          allow-search
          v-model="form.tags"
          :trigger-props="{ updateAtScroll: true }"
        >
          <a-option v-for="tag in allTags">
            {{ tag }}
          </a-option>
        </a-select>
      </a-form-item>
      <quill-editor
        ref="myQuillEditor"
        :options="editorOption"
        @change="onEditorChange($event)"
        @ready="onEditorReady"
        class="editor"
      >
      </quill-editor>
      <div class="submit-container">
        <a-button
          type="primary"
          shape="round"
          style="margin-top: 15px"
          @click="submit"
          >发布文章</a-button
        >
        <a-button
          type="primary"
          shape="round"
          style="margin-top: 15px; margin-left: 60px"
          @click="save"
          >存草稿</a-button
        >
      </div>
    </div>
  </div>
</template>

<style scoped>
.main-container {
  margin-left: 50px;
  width: 1000px;
  border: 2px solid #e1e1e1;
  border-radius: 20px;
  padding: 20px;
  margin-top: 20px;
}
.post-title {
}
.divider {
  height: 2px;
  width: 1000px;
  background-color: #e1e1e1;
}
.quill-editor /deep/ .ql-container {
  min-height: 300px;
  max-height: 600px; /* 设置最大高度 */
  overflow-y: auto; /* 在内容超过最大高度时出现滚动条 */
  font-size: 16px;
}

.submit-container {
  display: flex;
  justify-content: center;
}

.editor {
}

.return-container {
  margin-top: 30px;
  display: flex;
  align-items: center;
  text-align: left;
  margin-left: 40px;
  width: 70px;
}

.ql-snow .ql-picker.ql-size .ql-picker-label::before,
.ql-snow .ql-picker.ql-size .ql-picker-item::before {
  content: "14px" !important;
  font-size: 14px;
}

.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="10px"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="10px"]::before {
  content: "10px" !important;
  font-size: 10px;
}

.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="12px"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="12px"]::before {
  content: "12px" !important;
  font-size: 12px;
}

.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="16px"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="16px"]::before {
  content: "16px" !important;
  font-size: 16px;
}

.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="18px"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="18px"]::before {
  content: "18px" !important;
  font-size: 18px;
}

.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="20px"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="20px"]::before {
  content: "20px" !important;
  font-size: 20px;
}

.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="30px"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="30px"]::before {
  content: "30px" !important;
  font-size: 30px;
}

.ql-snow .ql-picker.ql-size .ql-picker-label[data-value="32px"]::before,
.ql-snow .ql-picker.ql-size .ql-picker-item[data-value="32px"]::before {
  content: "32px" !important;
  font-size: 32px;
}
</style>
