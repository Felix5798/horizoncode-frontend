<script setup>
import { ref } from "vue";
import MonacoEditor from "@/components/MonacoEditor.vue";
import { Left } from "@icon-park/vue-next";
import router from "@/router";
import { judgeResultPoll } from "@/api/JudgeResultPolling";
import { useRoute } from "vue-router";
import { Message } from "@arco-design/web-vue";
import { getJudgeRecordVo } from "@/api/JudgeRecordApi";
const route = useRoute();

const record = ref([]);

const activeTab = ref("1");

const compileSuccess = ref(null);

const sourceCode = ref({
  code: null,
  language: "java",
});

const returnBack = () => {
  router.back();
};

function caseColor(caseResult) {
  switch (caseResult) {
    case "Accepted":
      return "#14a814";
    case "WrongAnswer":
      return "#ff0000";
    case "RuntimeError":
      return "#ff9900";
    case "TimeLimitExceeded":
      return "#0033ff";
    case "MemoryLimitExceeded":
      return "#d000ff";
  }
  return "#bdbdbd";
}

function caseText(caseResult) {
  switch (caseResult) {
    case "Accepted":
      return "AC";
    case "WrongAnswer":
      return "WA";
    case "RuntimeError":
      return "RE";
    case "TimeLimitExceeded":
      return "TLE";
    case "MemoryLimitExceeded":
      return "MLE";
  }
  return "RE";
}

if (window.history.state.type === "realtime") {
  pollJudgeResult(route.params.id);

  function pollJudgeResult(judgeId, attempt = 0, maxAttempts = 30) {
    if (attempt >= maxAttempts) {
      Message.error(
        "服务器繁忙或本题判题耗时长,暂时不能显示判题结果,请去判题结果查看"
      );
      return; // 停止轮询
    }

    judgeResultPoll(judgeId).then((res) => {
      if (res.data.data === "pending") {
        setTimeout(() => {
          pollJudgeResult(judgeId, attempt + 1, maxAttempts); // 递归调用以继续轮询
        }, 500); // 1秒后再次轮询
      } else {
        sourceCode.value.code = res.data.data.code;
        if (res.data.data.compileSuccess) {
          compileSuccess.value = true;
          record.value = res.data.data.judgeCaseResults;
        } else {
          compileSuccess.value = false;
          compileFailedMessage.value = res.data.data.message;
        }
        // 在这里处理接收到的最终判题结果
      }
    });
  }
} else {
  getJudgeRecordVo(route.params.id)
    .then((res) => {
      if (res.data.code !== 200) {
        Message.error("查询判题结果失败");
      } else {
        sourceCode.value.code = res.data.data.code;
        if (res.data.data.compileSuccess) {
          compileSuccess.value = true;
          record.value = res.data.data.judgeCaseResults;
        } else {
          compileSuccess.value = false;
          compileFailedMessage.value = res.data.data.message;
        }
      }
    })
    .catch((err) => {
      Message.error("查询判题结果失败");
    });
}
// 清除 state，防止刷新后仍然保留该标记
window.history.replaceState(null, "", window.location.href);

const compileTitle = () => {
  if (compileSuccess.value === false) {
    return "编译信息";
  }
  return "测试点信息";
};

const ifRealTime = ref(false);

const compileFailedMessage = ref("");

/**
 * sse技术
 */

// 假设 `judgeId` 是你从前端获取的判题ID
const judgeId = route.params.id;

// // 创建 EventSource 对象并连接到服务器的 SSE 端点
// const eventSource = new EventSource(
//   `http://localhost:10010/problem/sse/connect?judgeId=${judgeId}`
// );
//
// // 处理接收到的消息
// eventSource.onmessage = (event) => {
//   // `event.data` 包含从服务器推送的消息体
//   try {
//     const result = JSON.parse(event.data); // 将 JSON 字符串解析为对象
//     console.log("Received result:", result);
//   } catch (e) {
//     console.error("Failed to parse message:", e);
//   }
// };
//
// // 处理错误
// eventSource.onerror = (error) => {
//   console.error("Error occurred:", error);
//   console.error("SSE connection error:", event);
//   console.log("ReadyState:", event.target.readyState);
//   eventSource.close(); // 关闭连接
// };
</script>

<template>
  <div class="main-container">
    <!--    <div class="problem-title-container">-->
    <!--      <h2>{{ record.problemId }}.{{ record.problemName }}</h2>-->
    <!--    </div>-->
    <div class="problem-menu-container">
      <a-tabs :default-active-key="1" v-model:active-key="activeTab">
        <a-tab-pane key="1" :title="compileTitle()"></a-tab-pane>
        <a-tab-pane key="2" title="源代码"> </a-tab-pane>
      </a-tabs>
    </div>
    <div
      class="problem-record-container"
      v-if="activeTab === '1' && compileSuccess !== false"
    >
      <a-space wrap>
        <div
          class="case-container"
          v-for="(caseResult, index) of record"
          :key="index"
          :style="{ backgroundColor: caseColor(caseResult.result) }"
        >
          <div class="case-id">#{{ index + 1 }}</div>
          <div class="case-result">{{ caseText(caseResult.result) }}</div>
          <div class="case-run-time-memory">
            {{ caseResult.executeTime }}ms/{{ caseResult.memoryUsage }}MB
          </div>
        </div>
      </a-space>
    </div>
    <div
      class="problem-record-container"
      v-if="activeTab === '1' && compileSuccess === false"
    >
      {{ compileFailedMessage }}
    </div>
    <div class="problem-code-container" v-if="activeTab === '2'">
      <MonacoEditor
        :codeValue="sourceCode.code"
        :language="sourceCode.language"
        :read-only="true"
        style="height: 56vh; width: 60vw"
      >
      </MonacoEditor>
    </div>
    <div class="return-button-container">
      <a-button
        type="primary"
        shape="round"
        size="large"
        style="margin-top: 10px"
        @click="returnBack"
        >返回</a-button
      >
    </div>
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
  display: flex;
  justify-content: center;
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
  display: flex;
  justify-content: center;
}
.case-run-time-memory {
  color: #ffffff;
  margin-top: 10px;
  font-size: 10px;
  display: flex;
  justify-content: center;
}
.return-button-container {
  display: flex;
  justify-content: center;
}
</style>
