<script setup>
import { reactive, ref } from "vue";
import router from "@/router";
import {
  deleteArticleApi,
  getArticleManageList,
  publishDraftArticle,
  unpulishArticle,
} from "@/api/ArticleManageApi";
import { Message } from "@arco-design/web-vue";
const data = ref([]);
const getStatusTextColor = (text) => {
  switch (text) {
    case "已上架":
      return "green";
    case "正在审核":
      return "gray";
    case "审核失败":
      return "red";
    case "草稿":
      return "orange";
    default:
      return "black";
  }
};

const currentMessage = ref("");

const messageVisible = ref(false);

const messageUnVisible = () => {
  messageVisible.value = false;
};

const getReason = (record) => {
  messageVisible.value = true;
  currentMessage.value = record.message;
};

const publishButton = (status) => {
  if (status === "草稿") {
    return true;
  }
  return false;
};

const unPublishButton = (status) => {
  if (status === "已上架") {
    return true;
  }
  return false;
};

const getReasonButton = (status) => {
  if (status === "审核失败") {
    return true;
  }
  return false;
};

const columns = [
  {
    title: "文章标题",
    dataIndex: "title",
    width: 300,
    slotName: "titleSlot",
  },
  {
    title: "状态",
    dataIndex: "status",
    width: 90,
  },
  {
    title: "点赞数量",
    dataIndex: "likeCount",
    width: 90,
  },
  {
    title: "评论数量",
    dataIndex: "commentCount",
    width: 90,
  },
  {
    title: "收藏数量",
    dataIndex: "collectCount",
    width: 90,
  },
  {
    title: "阅读量",
    dataIndex: "readCount",
    width: 90,
  },
  {
    title: "操作",
    slotName: "optional",
    width: 250,
  },
];

const publish = (id) => {
  console.log("上架");
  console.log(id);
  publishDraftArticle(id)
    .then((res) => {
      if (res.data.code === 200) {
        Message.success("上架成功");
        getArticleList();
      } else {
        Message.error(res.data.message);
      }
    })
    .catch((err) => {
      Message.error(err.message);
    });
};

const unpublish = (id) => {
  console.log("下架");
  console.log(id);

  unpulishArticle(id)
    .then((res) => {
      if (res.data.code === 200) {
        Message.success("下架成功");
        getArticleList();
      } else {
        Message.error(res.data.message);
      }
    })
    .catch((err) => {
      Message.error(err.message);
    });
};

const page = ref({
  pageSize: 10,
  total: 0,
  currentPage: 1,
});

const getArticleList = () => {
  getArticleManageList(page.value.currentPage, page.value.pageSize)
    .then((res) => {
      data.value = res.data.data;
      page.value.total = res.data.total;
      page.value.pageSize = res.data.pageSize;
      page.value.currentPage = res.data.currentPage;
    })
    .catch((err) => {
      Message.error(err);
    });
};

getArticleList();
const viewArticle = (record) => {
  window.open(`/article/${record.id}`, "_blank");
};

const deleteArticle = (record) => {
  var id = record.id;
  var status = record.status;
  console.log(status);
  if (status === "已上架") {
    Message.error("文章已上架,请下架文章自动保存到草稿箱后再删除");
    return;
  }
  deleteArticleApi(id)
    .then((res) => {
      if (res.data.code === 200) {
        Message.success("删除成功");
        getArticleList();
      } else {
        Message.error(res.data.errorMessage);
      }
    })
    .catch((err) => {
      Message.error(err);
    });
};

const editArticle = (record) => {
  var id = record.id;
  var status = record.status;
  console.log(status);
  if (status === "已上架") {
    Message.error("文章已上架,请下架文章自动保存到草稿箱后即可编辑");
    return;
  }
  router.push(`/admin/edit/article/${id}`);
};
</script>

<template>
  <a-table
    :data="data"
    style="margin-top: 30px"
    :columns="columns"
    :pagination="false"
  >
    <!--        <template #cell="{ record }">-->
    <!--          <span :style="{ color: getStatusTextColor(record.status) }">{{-->
    <!--            record.status-->
    <!--          }}</span>-->
    <!--        </template>-->
    <template #titleSlot="{ record }">
      <div class="title" @click="viewArticle(record)">
        {{ record.title }}
      </div>
    </template>
    <template #optional="{ record }">
      <a-popconfirm
        content="确认上架这篇文章"
        type="warning"
        @ok="publish(record.id)"
      >
        <a-button style="margin-right: 10px" v-if="publishButton(record.status)"
          >上架</a-button
        >
      </a-popconfirm>
      <a-popconfirm
        content="确认下架这篇文章，一些互动数据可能会受到影响"
        type="warning"
        @ok="unpublish(record.id)"
      >
        <a-button
          style="margin-right: 10px"
          v-if="unPublishButton(record.status)"
          >下架</a-button
        >
      </a-popconfirm>
      <a-button
        style="margin-right: 10px"
        @click="getReason(record)"
        v-if="getReasonButton(record.status)"
        >查看原因</a-button
      >
      <a-button type="primary" @click="editArticle(record)">编辑</a-button>
      <a-popconfirm
        content="你真的要删除这篇文章嘛，删除后不能恢复"
        type="warning"
        @ok="deleteArticle(record)"
      >
        <a-button type="primary" status="danger" style="margin-left: 10px"
          >删除</a-button
        >
      </a-popconfirm>
    </template>
  </a-table>
  <div class="pagination-container">
    <a-pagination
      :page-size="10"
      @change="getArticleList"
      v-model:current="page.currentPage"
      v-model:total="page.total"
    />
  </div>
  <a-modal
    v-model:visible="messageVisible"
    @ok="messageUnVisible"
    @cancel="messageUnVisible"
  >
    <template #title>审核失败原因</template>
    <div>
      {{ currentMessage }}
    </div>
  </a-modal>
</template>

<style scoped>
.manage-problem {
  margin-top: 20px;
  margin-left: 10px;
}

.pagination-container {
  display: flex;
  justify-content: center;
  align-content: center;
  margin-left: 10px;
  height: 80px;
}

.title:hover {
  cursor: pointer;
  color: dodgerblue;
}
</style>
