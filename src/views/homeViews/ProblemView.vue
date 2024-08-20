<template>
  <div class="about">
    <div class="search-container">
      <a-dropdown-button
        class="problem-list-button"
        size="large"
        @select="selectProblemList"
      >
        题单
        <template #icon>
          <icon-down />
        </template>
        <template #content>
          <a-doption style="width: 150px">腾讯</a-doption>
          <a-doption>字节跳动</a-doption>
          <a-doption>阿里巴巴</a-doption>
          <a-doption>百度</a-doption>
        </template>
      </a-dropdown-button>
      <a-dropdown-button
        class="status-button"
        size="large"
        @select="selectStatus"
      >
        状态
        <template #icon>
          <icon-down />
        </template>
        <template #content>
          <a-doption style="width: 120px">未尝试</a-doption>
          <a-doption>尝试未通过</a-doption>
          <a-doption>已通过</a-doption>
        </template>
      </a-dropdown-button>
      <a-dropdown-button
        class="difficulty-button"
        size="large"
        @select="selectDifficulty"
      >
        难度
        <template #icon>
          <icon-down />
        </template>
        <template #content>
          <a-doption style="width: 100px; color: #24b348">简单</a-doption>
          <a-doption style="width: 100px; color: orange">中等</a-doption>
          <a-doption style="width: 100px; color: red">困难</a-doption>
        </template>
      </a-dropdown-button>
      <a-dropdown-button class="tag-button" size="large">
        标签
        <template #icon>
          <icon-down />
        </template>
        <template #content>
          <div class="tag-list-container">
            <a-tag
              class="selectTag"
              style="margin: 5px 5px 5px 5px"
              v-for="tag in allTagList"
              @click="selectTag(tag)"
              @mouseover="hoverTag(tag)"
              @mouseleave="unHoverTag(tag)"
              :color="
                checkTagList.includes(tag)
                  ? hoverTagList.includes(tag)
                    ? '#168cff'
                    : '#165dff'
                  : hoverTagList.includes(tag)
                  ? 'gray'
                  : ''
              "
            >
              {{ tag }}
            </a-tag>
          </div>
        </template>
      </a-dropdown-button>
      <a-space direction="vertical" size="large" class="search-input">
        <a-input-search
          :style="{ width: '320px' }"
          placeholder="Please enter something"
          @search="search"
          @change="search"
        />
      </a-space>
    </div>
    <div class="tag-container">
      <a-tag
        style="margin: 5px 5px 5px 5px"
        v-model="problemList"
        @close="deleteProblemList"
        v-if="problemList.length > 0"
        closable
      >
        {{ problemList }}
      </a-tag>
      <a-tag
        style="margin: 5px 5px 5px 5px"
        v-model="status"
        @close="deleteStatus"
        v-if="status.length > 0"
        closable
      >
        {{ status }}
      </a-tag>
      <a-tag
        style="margin: 5px 5px 5px 5px"
        v-model="difficulty"
        @close="deleteDifficulty"
        v-if="difficulty.length > 0"
        closable
      >
        {{ difficulty }}
      </a-tag>
      <a-tag
        style="margin: 5px 5px 5px 5px"
        v-model="status"
        @close="deleteProblemName"
        v-if="problemName.length > 0"
        closable
      >
        {{ problemName }}
      </a-tag>
      <a-tag
        style="margin: 5px 5px 5px 5px"
        v-for="tag in checkTagList"
        :key="tag"
        @close="deleteTag(tag)"
        closable
      >
        {{ tag }}
      </a-tag>
    </div>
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
        <a-tag style="margin: 5px 5px 5px 5px" v-for="tag in record.tags">
          {{ tag }}
        </a-tag>
      </template>
      <template #difficultySlot="{ record }">
        <span :style="{ color: getDifficultyTextColor(record.difficulty) }">{{
          record.difficulty
        }}</span>
      </template>
      <template #statusSlot="{ record }">
        <check-small
          v-if="record.status === '通过'"
          theme="filled"
          size="20"
          fill="#24b348"
        />
        <close-small
          v-if="record.status === '尝试'"
          theme="filled"
          size="20"
          fill="#ff4000"
        />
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
  </div>
</template>

<script setup>
import { computed, reactive, ref } from "vue";

import { CheckSmall, CloseSmall } from "@icon-park/vue-next";

import { useRouter } from "vue-router";

const router = useRouter();

const columns = reactive([
  {
    title: "",
    dataIndex: "status",
    slotName: "statusSlot",
    width: 50,
  },
  {
    title: "题号",
    dataIndex: "id",
    width: 70,
  },
  {
    title: "题目名称",
    dataIndex: "name",
    slotName: "nameSlot",
    width: 460,
  },
  {
    title: "标签",
    dataIndex: "tags",
    slotName: "tagSlot",
    width: 220,
  },
  {
    title: "难度",
    dataIndex: "difficulty",
    slotName: "difficultySlot",
    width: 80,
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
    title: "通过率",
    width: 80,
  },
]);
const data = ref([
  {
    status: "通过",
    id: 1,
    name: "A+B problem",
    tags: ["模拟"],
    difficulty: "简单",
    submitTotal: 128,
    acceptTotal: 114,
  },
  {
    status: "尝试",
    id: 2,
    name: "编辑距离",
    tags: ["动态规划"],
    difficulty: "中等",
    submitTotal: 60,
    acceptTotal: 24,
  },
  {
    status: "通过",
    id: 3,
    name: "张三的最短路问题",
    tags: ["最短路", "堆"],
    difficulty: "中等",
    submitTotal: 0,
    acceptTotal: 0,
  },
  {
    status: "未尝试",
    id: 4,
    name: "[NOIP2002 提高组] 字串变换",
    tags: ["字符串", "搜索", "广度优先搜索,BFS", "剪枝", "折半搜索"],
    difficulty: "困难",
    submitTotal: 0,
    acceptTotal: 0,
  },
]);
const getDifficultyTextColor = (text) => {
  switch (text) {
    case "简单":
      return "#24b348";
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
      return "#24b348";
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

const hoverProblemId = ref(0);
const problemList = ref("");
const status = ref("");
const difficulty = ref("");
const problemName = ref("");
const checkTagList = ref(["动态规划", "测试3", "记忆化搜索", "KMP算法"]);
const hoverTagList = ref([]);
const allTagList = ref([
  "动态规划",
  "字符串",
  "入门",
  "测试1",
  "测试2",
  "测试3",
  "扩展欧几里得定理",
  "01背包",
  "完全背包",
  "多重背包",
  "凸包",
  "递归",
  "记忆化搜索",
  "广度优先搜索,BFS",
  "深度优先搜多,DFS",
  "KMP算法",
  "图论",
  "最短路",
  "dijkstra算法",
]);

/**
 * 以下为筛选条件
 */

/**
 * 题单筛选条件
 * @param v
 */
const selectProblemList = (v) => {
  problemList.value = v;
  selectProblem();
};

const selectStatus = (v) => {
  status.value = v;
  selectProblem();
};

const selectDifficulty = (v) => {
  difficulty.value = v;
  selectProblem();
};

const search = (v) => {
  problemName.value = v;
  selectProblem();
};

const deleteProblemList = () => {
  problemList.value = "";
  selectProblem();
};

const deleteStatus = () => {
  status.value = "";
  selectStatus();
};

const deleteDifficulty = () => {
  difficulty.value = "";
  selectProblem();
};

const deleteProblemName = () => {
  problemName.value = "";
  selectProblem();
};

const selectTag = (tag) => {
  if (checkTagList.value.includes(tag)) {
    let index = checkTagList.value.indexOf(tag);
    checkTagList.value.splice(index, 1);
  } else {
    checkTagList.value.push(tag);
  }
  selectProblem();
};

const hoverTag = (tag) => {
  if (!hoverTagList.value.includes(tag)) {
    hoverTagList.value.push(tag);
  }
};

const unHoverTag = (tag) => {
  if (hoverTagList.value.includes(tag)) {
    let index = hoverTagList.value.indexOf(tag);
    hoverTagList.value.splice(index, 1);
  }
};

const deleteTag = (tag) => {
  if (checkTagList.value.includes(tag)) {
    let index = checkTagList.value.indexOf(tag);
    checkTagList.value.splice(index, 1);
    console.log(checkTagList.value);
  }
  selectProblem();
};

const solveProblem = (problemId) => {
  window.open(`/problem/solve/${problemId}`, "_blank");
  //router.push(`/problem/solve/${problemId}`);
};

const selectProblem = () => {
  const selectProblemDto = {
    problemList: problemList.value,
    status: status.value,
    difficulty: difficulty.value,
    tags: checkTagList.value,
    problemName: problemName.value,
  };
  console.log(selectProblemDto);
};
</script>
<style>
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

.search-container {
  width: 1000px;
  height: 80px;
  display: flex;
  align-items: center;
  margin-left: 10px;
  margin-top: 20px;
}

.problem-list-button {
  margin-left: 20px;
  margin-right: 10px;
  background-color: #24b348 !important;
}

.status-button {
  margin-left: 10px;
  margin-right: 10px;
}

.difficulty-button {
  margin-left: 10px;
  margin-right: 10px;
}

.tag-button {
  margin-left: 10px;
  margin-right: 10px;
}

.search-input {
  margin-left: 10px;
  margin-right: 10px;
}

.tag-container {
  margin-left: 20px;
  text-align: left;
  width: 900px;
}

.tag-list-container {
  width: 200px;
}

.selectTag:hover {
}
</style>
