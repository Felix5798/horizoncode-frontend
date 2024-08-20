<script setup>
import {
  deleteProblemApi,
  getProblemManageList,
  getProblemManageVo,
} from "@/api/ProblemManageApi";

const show = ref(true);
import { reactive, ref } from "vue";
import { Message } from "@arco-design/web-vue";
import router from "@/router";

const columns = reactive([
  {
    title: "编号",
    dataIndex: "id",
    width: 80,
  },
  {
    title: "题目名称",
    dataIndex: "name",
    slotName: "nameSlot",
    width: 260,
  },
  {
    title: "标签",
    dataIndex: "tags",
    slotName: "tagSlot",
    width: 180,
  },
  {
    title: "难度",
    dataIndex: "difficulty",
    slotName: "difficultySlot",
    width: 80,
  },
  {
    title: "状态",
    dataIndex: "status",
    slotName: "statusSlot",
    width: 110,
  },
  {
    title: "提交数",
    dataIndex: "submitTotal",
    width: 80,
  },
  {
    title: "通过数",
    dataIndex: "acceptTotal",
    width: 80,
  },
  {
    title: "操作",
    slotName: "optional",
    width: 160,
  },
]);
const data = ref([
  {
    id: "1",
    name: "A+B problem",
    tags: ["模拟"],
    difficulty: "简单",
    status: "审核通过",
    submitTotal: "128",
    acceptTotal: "114",
  },
  {
    id: "2",
    name: "编辑距离",
    tags: ["动态规划"],
    difficulty: "中等",
    status: "审核通过",
    submitTotal: "60",
    acceptTotal: "24",
  },
  {
    id: "3",
    name: "张三的最短路问题",
    tags: ["最短路", "堆"],
    difficulty: "中等",
    status: "审核不通过",
    submitTotal: "0",
    acceptTotal: "0",
  },
  {
    id: "4",
    name: "[NOIP2002 提高组] 字串变换",
    tags: ["字符串", "搜索", "广度优先搜索,BFS", "剪枝", "折半搜索"],
    difficulty: "困难",
    status: "正在审核",
    submitTotal: "0",
    acceptTotal: "0",
  },
]);
const view = (record) => {
  console.log("record:");
  console.log(record);
};
const editProblem = (id) => {
  console.log("编辑问题:" + id);
  router.push(`/admin/manage/problem/${id}`);
};

const getDifficultyTextColor = (text) => {
  switch (text) {
    case "简单":
      return "green";
    case "中等":
      return "orange";
    case "困难":
      return "red";
    default:
      return "black";
  }
};
const getStatusTextColor = (text) => {
  switch (text) {
    case "审核通过":
      return "green";
    case "正在审核":
      return "gray";
    case "审核不通过":
      return "red";
    default:
      return "black";
  }
};

const page = ref({
  pageSize: 10,
  total: 1,
  currentPage: 1,
});

const getProblemList = () => {
  console.log("currentPage" + page.value.currentPage);
  const problemDto = {
    pageSize: page.value.pageSize,
    currentPage: 1,
  };
  if (page.value.currentPage != null && page.value.currentPage != "") {
    problemDto.currentPage = page.value.currentPage;
  }
  getProblemManageList(problemDto)
    .then((res) => {
      console.log(res.data.data);
      data.value = res.data.data;
      page.value.total = res.data.total;
      page.value.pageSize = res.data.pageSize;
      page.value.currentPage = res.data.currentPage;
      console.log("page:");
      console.log(page.value);
    })
    .catch((error) => {
      Message.error("服务器繁忙");
    });
};

getProblemList();

const deleteProblem = (id) => {
  console.log("删除问题:" + id);
  deleteProblemApi(id)
    .then((res) => {
      console.log(res);
      getProblemList();
    })
    .catch((err) => {
      console.log(err);
    });
};

const solveProblem = (problemId) => {
  window.open(`/problem/solve/${problemId}`, "_blank");
  //router.push(`/problem/solve/${problemId}`);
};

const hoverProblemId = ref(0);
</script>

<template>
  <a-table
    :columns="columns"
    column-resizable
    :data="data"
    :pagination="false"
    class="manage-problem"
  >
    <template #nameSlot="{ record }">
      <div
        :style="{
          color:
            hoverProblemId === record.id
              ? '#327ef3!important'
              : 'black!important',
          cursor: 'pointer',
        }"
        @mouseover="hoverProblemId = record.id"
        @mouseleave="hoverProblemId = 0"
        @click="solveProblem(record.id)"
      >
        {{ record.name }}
      </div>
    </template>
    <template #tagSlot="{ record }">
      <a-tag
        style="margin-right: 5px; margin-bottom: 5px"
        v-for="tag in record.tags"
      >
        {{ tag }}
      </a-tag>
    </template>
    <template #difficultySlot="{ record }">
      <span :style="{ color: getDifficultyTextColor(record.difficulty) }">{{
        record.difficulty
      }}</span>
    </template>
    <template #statusSlot="{ record }">
      <span :style="{ color: getStatusTextColor(record.status) }">{{
        record.status
      }}</span>
    </template>
    <template #optional="{ record }">
      <a-button
        type="primary"
        class="edit-button"
        @click="editProblem(record.id)"
        >编辑
      </a-button>
      <a-popconfirm
        content="你真的要删除这道题目嘛，删除后不能恢复"
        type="warning"
        @ok="deleteProblem(record.id)"
      >
        <a-button type="primary" status="danger" class="delete-button"
          >删除
        </a-button>
      </a-popconfirm>
    </template>
  </a-table>
  <div class="pagination-container">
    <a-pagination
      :page-size="10"
      @change="getProblemList"
      v-model:current="page.currentPage"
      v-model:total="page.total"
    />
  </div>
</template>

<style scoped>
.manage-problem {
  margin-top: 20px;
  margin-left: 10px;
}

.edit-button {
  margin-left: -5px;
  margin-right: 15px;
}

.pagination-container {
  display: flex;
  justify-content: center;
  align-content: center;
  margin-left: 10px;
  height: 80px;
}
</style>
