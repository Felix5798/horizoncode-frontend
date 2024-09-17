<script setup>
import { ref } from "vue";
import { uploadApi } from "@/api/UploadApi";
import { Message } from "@arco-design/web-vue";
import store from "@/store";
import { updateUserAvatar } from "@/api/UserInfoApi";

const file = ref();
const fileUrl = ref();

const onChange = (_, currentFile) => {
  file.value = {
    ...currentFile,
    // url: URL.createObjectURL(currentFile.file),
  };
};
const onProgress = (currentFile) => {
  file.value = currentFile;
};

const updateAvatar = () => {
  console.log(fileUrl.value);
  store.commit("user/updateUserAvatar", fileUrl.value);
  updateUserAvatar(fileUrl.value)
    .then((res) => {
      if (res.data.code === 200) {
        Message.success("头像修改成功");
      } else {
        Message.error(res.data.errorMessage);
      }
    })
    .catch((err) => {
      Message.error(err);
    });
};

const onSuccess = (fileItem) => {
  if (fileItem.response.data.status === "200") {
    fileUrl.value = fileItem.response.data.fileUrl;
  } else {
    Message.error("上传失败,原因是" + fileItem.response.data.message);
  }
};
</script>

<template>
  <div class="update-avatar">
    <div
      style="
        font-size: 20px;
        font-weight: bold;
        margin-bottom: 10px;
        display: flex;
        justify-content: center;
      "
    >
      修改头像
    </div>
    <div style="display: flex; justify-content: center">
      <a-upload
        action="http://localhost:10010/user/upload"
        :fileList="file ? [file] : []"
        :show-file-list="false"
        @change="onChange"
        @progress="onProgress"
        @success="onSuccess"
      >
        <template #upload-button>
          <div
            :class="`arco-upload-list-item${
              file && file.status === 'error'
                ? ' arco-upload-list-item-error'
                : ''
            }`"
          >
            <div
              class="arco-upload-list-picture custom-upload-avatar"
              v-if="file && file.url"
            >
              <img :src="file.url" alt="" />
              <div class="arco-upload-list-picture-mask">
                <IconEdit />
              </div>
              <a-progress
                v-if="file.status === 'uploading' && file.percent < 100"
                :percent="file.percent"
                type="circle"
                size="large"
                :style="{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: 'translateX(-50%) translateY(-50%)',
                }"
              />
            </div>
            <div class="arco-upload-picture-card" v-else>
              <div class="arco-upload-picture-card-text">
                <IconPlus />
                <div style="margin-top: 10px; font-weight: 600">Upload</div>
              </div>
            </div>
          </div>
        </template>
      </a-upload>
    </div>
    <div style="margin-top: 20px; display: flex; justify-content: center">
      <a-button type="primary" shape="round" @click="updateAvatar"
        >确定</a-button
      >
    </div>
  </div>
</template>

<style scoped>
.update-avatar {
  margin-left: 40px;
  margin-top: 60px;
  width: 400px;
}
.arco-upload-picture-card {
  min-width: 200px;
  height: 200px;
  border-radius: 50%;
}
.arco-upload-list-picture {
  width: 200px;
  height: 200px;
  border-radius: 50%;
}
</style>
