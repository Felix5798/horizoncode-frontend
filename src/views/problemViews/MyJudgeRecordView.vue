<script setup>
import { computed, reactive, ref, watch } from "vue";
import router from "@/router";

const columns = [
  {
    title: "编号",
    dataIndex: "id",
    width: 120,
  },
  {
    title: "题目名称",
    dataIndex: "name",
    slotName: "nameSlot",
    width: 280,
  },
  {
    title: "难度",
    dataIndex: "difficulty",
    slotName: "difficultySlot",
    width: 80,
  },
  {
    title: "状态",
    dataIndex: "judgeResult",
    slotName: "judgeResultSlot",
    width: 160,
  },
  // {
  //   title: "运行时间",
  //   dataIndex: "executionTime",
  //   width: 80,
  // },
  // {
  //   title: "运行内存",
  //   dataIndex: "memoryUsage",
  //   width: 80,
  // },
  {
    title: "",
    slotName: "optional",
    width: 80,
  },
];
const record = ref([
  {
    id: 1,
    name: "A+B problem",
    difficulty: "简单",
    judgeResult: "Accepted",
    executionTime: 128,
    memoryUsage: 114,
  },
  {
    id: 1,
    name: "A+B problem",
    difficulty: "简单",
    judgeResult: "UnAccepted",
    executionTime: 128,
    memoryUsage: 114,
  },
  {
    id: 1,
    name: "A+B problem",
    difficulty: "简单",
    judgeResult: "UnAccepted",
    executionTime: 128,
    memoryUsage: 114,
  },
  {
    id: 1,
    name: "A+B problem",
    difficulty: "简单",
    judgeResult: "CompileError",
    executionTime: 128,
    memoryUsage: 114,
  },
  {
    id: 2,
    name: "斐波那契数列",
    difficulty: "中等",
    judgeResult: "UnAccepted",
    executionTime: 2000,
    memoryUsage: 114,
  },
  {
    id: 51,
    name: "疯狂的采药",
    difficulty: "困难",
    judgeResult: "CompileError",
  },
  {
    id: 51,
    name: "疯狂的采药",
    difficulty: "困难",
    judgeResult: "CompileError",
  },
  {
    id: 51,
    name: "疯狂的采药",
    difficulty: "困难",
    judgeResult: "CompileError",
    executionTime: 128,
    memoryUsage: 520,
  },
  {
    id: 51,
    name: "疯狂的采药",
    difficulty: "困难",
    judgeResult: "CompileError",
    executionTime: 128,
    memoryUsage: 520,
  },
  {
    id: 51,
    name: "疯狂的采药",
    difficulty: "困难",
    judgeResult: "CompileError",
    executionTime: 128,
    memoryUsage: 520,
  },
  {
    id: 51,
    name: "疯狂的采药",
    difficulty: "困难",
    judgeResult: "CompileError",
    executionTime: 128,
    memoryUsage: 520,
  },
  {
    id: 51,
    name: "疯狂的采药",
    difficulty: "困难",
    judgeResult: "CompileError",
    executionTime: 128,
    memoryUsage: 520,
  },
  {
    id: 51,
    name: "疯狂的采药",
    difficulty: "困难",
    judgeResult: "CompileError",
    executionTime: 128,
    memoryUsage: 520,
  },
  {
    id: 51,
    name: "疯狂的采药",
    difficulty: "困难",
    judgeResult: "CompileError",
    executionTime: 128,
    memoryUsage: 520,
  },
  {
    id: 51,
    name: "疯狂的采药",
    difficulty: "困难",
    judgeResult: "CompileError",
    executionTime: 128,
    memoryUsage: 520,
  },
]);

const viewProblem = (recordId) => {
  router.push(`/problem/record/${recordId}`);
};

const getProblemList = () => {};

const page = reactive({
  currentPage: 1,
  total: 1,
});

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

const getJudgeResultTextColor = (text) => {
  switch (text) {
    case "Accepted":
      return "green";
    case "CompileError":
      return "orange";
    case "UnAccepted":
      return "red";
    default:
      return "black";
  }
};

const judgeResult = ref("");

const problemName = ref("");

const searchProblemRecord = () => {};

watch(
  () => judgeResult.value,
  () => {
    searchProblemRecord();
  }
);

const solveProblem = (problemId) => {
  window.open(`/problem/solve/${problemId}`, "_blank");
  //router.push(`/problem/solve/${problemId}`);
};

const hoverProblemId = ref(0);
</script>

<template>
  <h2>我的提交记录</h2>
  <div class="record-header">
    <!--    <div style="font-size: 18px">查找记录</div>-->
    <a-input-search
      :style="{ width: '280px' }"
      placeholder="请输入题目或编号"
      v-model:model-value="problemName"
      search-button
      @change="searchProblemRecord"
    >
      <template #button-icon>
        <icon-search @click="searchProblemRecord" />
      </template>
      <template #button-default> 搜索 </template>
    </a-input-search>
  </div>
  <div class="select-container">
    <a-select
      :style="{ width: '160px' }"
      placeholder="Select"
      v-model:model-value="judgeResult"
      allow-clear
      :trigger-props="{ updateAtScroll: true }"
    >
      <a-option>Accepted</a-option>
      <a-option>UnAccepted</a-option>
      <a-option>CompileError</a-option>
    </a-select>
  </div>
  <a-table :columns="columns" :data="record" :pagination="false">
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
    <template #difficultySlot="{ record }">
      <span :style="{ color: getDifficultyTextColor(record.difficulty) }">{{
        record.difficulty
      }}</span>
    </template>
    <template #judgeResultSlot="{ record }">
      <span :style="{ color: getJudgeResultTextColor(record.judgeResult) }">{{
        record.judgeResult
      }}</span>
    </template>
    <template #optional="{ record }">
      <a-button type="primary" @click="viewProblem(record.id)"
        >查看详情
      </a-button>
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
.record-header {
  display: flex;
  height: 50px;
  justify-items: flex-start;
  align-items: center;
}

.select-container {
  display: flex;
  height: 50px;
  justify-items: flex-start;
  align-items: center;
  margin-bottom: 10px;
}

.pagination-container {
  display: flex;
  justify-content: center;
  align-content: center;
  margin-left: 10px;
  height: 80px;
}
</style>
