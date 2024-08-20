<script setup>
import { ref } from "vue";
import MonacoEditor from "@/components/MonacoEditor.vue";
import { Left } from "@icon-park/vue-next";
import router from "@/router";

const record = ref({
  id: 1,
  problemId: 114,
  problemName: "张三的背包",
  compileSuccess: true,
  judgeResult: "UnAccepted",
  case: [
    {
      id: 1,
      result: "AC",
      executionTime: 98,
      memoryUsage: 214,
    },
    {
      id: 2,
      result: "AC",
      executionTime: 2,
      memoryUsage: 3,
    },
    {
      id: 3,
      result: "TLE",
      executionTime: 2010,
      memoryUsage: 410,
    },
    {
      id: 4,
      result: "TLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 4,
      result: "TLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 5,
      result: "RE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 6,
      result: "MLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 7,
      result: "MLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 8,
      result: "MLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 9,
      result: "MLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 10,
      result: "MLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 11,
      result: "MLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 12,
      result: "MLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 13,
      result: "WA",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 14,
      result: "WA",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 9,
      result: "MLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 10,
      result: "MLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 11,
      result: "MLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 12,
      result: "MLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 13,
      result: "WA",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 14,
      result: "WA",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 10,
      result: "MLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 11,
      result: "MLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 12,
      result: "MLE",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 13,
      result: "WA",
      executionTime: 300,
      memoryUsage: 520,
    },
    {
      id: 14,
      result: "WA",
      executionTime: 300,
      memoryUsage: 520,
    },
  ],
});

const activeTab = ref("1");

const sourceCode = {
  codeValue:
    "public class Main {\n" +
    "    public static void main(String[] args) {\n" +
    '        System.out.println("hello world!");\n' +
    "    }\n" +
    "}",
  language: "java",
};

const returnBack = () => {
  router.back();
};

function caseColor(caseResult) {
  switch (caseResult) {
    case "AC":
      return "#14a814";
    case "WA":
      return "#ff0000";
    case "RE":
      return "#ff9900";
    case "TLE":
      return "#0033ff";
    case "MLE":
      return "#d000ff";
  }
  return "#bdbdbd";
}
</script>

<template>
  <div class="main-container">
    <div class="problem-title-container">
      <h2>{{ record.problemId }}.{{ record.problemName }}</h2>
    </div>
    <div class="problem-menu-container">
      <a-tabs :default-active-key="1" v-model:active-key="activeTab">
        <a-tab-pane key="1" title="测试点信息"></a-tab-pane>
        <a-tab-pane key="2" title="源代码"> </a-tab-pane>
      </a-tabs>
    </div>
    <div class="problem-record-container" v-if="activeTab === '1'">
      <a-space wrap>
        <div
          class="case-container"
          v-for="(caseResult, index) of record.case"
          :key="index"
          :style="{ backgroundColor: caseColor(caseResult.result) }"
        >
          <div class="case-id">#{{ index + 1 }}</div>
          <div class="case-result">{{ caseResult.result }}</div>
          <div class="case-run-time-memory">
            {{ caseResult.executionTime }}ms/{{ caseResult.memoryUsage }}MB
          </div>
        </div>
      </a-space>
    </div>
    <div class="problem-code-container" v-if="activeTab === '2'">
      <MonacoEditor
        :codeValue="sourceCode.codeValue"
        :language="sourceCode.language"
        :read-only="true"
        style="height: 56vh; width: 60vw"
      >
      </MonacoEditor>
    </div>
    <a-button
      type="primary"
      shape="round"
      size="large"
      style="margin-top: 10px"
      @click="returnBack"
      >返回</a-button
    >
  </div>
</template>

<style scoped>
.main-container {
  width: 60vw;
  margin-top: 3vh;
  margin-bottom: 1vh;
}
.problem-title-container {
  width: 60vw;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-bottom: 1vh;
}
.problem-menu-container {
  width: 60vw;
  height: 6vh;
  margin-bottom: 3vh;
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
.problem-record-container {
  width: 60vw;
  margin-top: 1vh;
  margin-bottom: 1vh;
}
.problem-code-container {
  width: 60vw;
  height: 57vh;
  margin-top: 1vh;
  margin-bottom: 1vh;
}

.case-container {
  width: 100px;
  height: 100px;
}
.case-id {
  display: flex;
  align-items: flex-start;
  margin-left: 10px;
  margin-top: 10px;
  color: #ffffff;
}
.case-result {
  color: #ffffff;
  margin-top: 10px;
  font-size: 20px;
}
.case-run-time-memory {
  color: #ffffff;
  margin-top: 10px;
  font-size: 10px;
}
</style>
