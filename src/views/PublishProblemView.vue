<template>
  <div class="container">
    <div
      class="return-container"
      @mouseover="returnButtonIsHovered = true"
      @mouseleave="returnButtonIsHovered = false"
      v-if="ifShowReturnButton"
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
    <a-form
      :model="form"
      :style="{ width: '600px', marginTop: '10px' }"
      :size="size"
    >
      <a-form-item label="题目名称" extra="小于等于32个字符" feedback required>
        <a-input v-model="form.name" placeholder="请输入题目名称" />
      </a-form-item>
      <a-form-item label="题目简介" extra="小于等于32个字符" feedback>
        <a-input v-model="form.introduction" placeholder="请输入题目简介" />
      </a-form-item>
      <a-form-item
        label="标签"
        extra="至少一个标签，如:动态规划、二分、贪心，按enter结束一个标签的输入"
        required
      >
        <a-input-tag
          v-model="form.tags"
          placeholder="请输入标签"
          style="text-align: left"
        />
      </a-form-item>
      <a-form-item
        label="题目难度"
        :rules="[{ match: /section one/, message: 'must select one' }]"
        feedback
        required
      >
        <a-select v-model="form.difficulty" placeholder="简单">
          <a-option value="简单">简单</a-option>
          <a-option value="中等">中等</a-option>
          <a-option value="困难">困难</a-option>
        </a-select>
      </a-form-item>
      <a-form-item label="题目描述" feedback required></a-form-item>
    </a-form>
    <div class="markdown-editor">
      <v-md-editor
        v-model="form.text"
        height="350px"
        width="280px"
      ></v-md-editor>
    </div>
    <a-form
      :model="form"
      :style="{ width: '600px', marginTop: '20px', marginLeft: '30px' }"
      :size="size"
    >
      <a-form-item
        label="时间限制(ms)"
        extra="500ms-3000ms,输入整数数字"
        feedback
        required
      >
        <a-input-number
          v-model="form.timeLimit"
          placeholder="请输入时间限制"
          :min="500"
          :max="3000"
        />
      </a-form-item>
      <a-form-item
        label="内存限制(MB)"
        extra="64MB-512MB,输入整数数字"
        feedback
        required
      >
        <a-input-number
          v-model="form.memoryLimit"
          placeholder="请输入内存限制"
          :min="64"
          :max="512"
        />
      </a-form-item>
    </a-form>
    <a-form-item
      v-for="(judgeCaseItem, index) of form.judgeCase"
      :label="`测试用例${index + 1}`"
      feedback
      required
      class="judgeCase"
    >
      <a-form-item label="输入">
        <div class="caseText">
          <a-textarea
            v-model="form.judgeCase[index].input"
            class="caseTextArea"
            placeholder="Please enter something"
            allow-clear
          />
        </div>
      </a-form-item>

      <a-form-item label="输出">
        <div class="caseText">
          <a-textarea
            v-model="form.judgeCase[index].output"
            class="caseTextArea"
            placeholder="Please enter something"
            allow-clear
          />
        </div>
      </a-form-item>
      <a-form-item>
        <div class="deleteOrAddCase">
          <div class="deleteOrAddCaseContainer">
            <div class="addCase">
              <a-button
                type="primary"
                status="danger"
                @click="deleteCase(index)"
                >删除用例
              </a-button>
            </div>
            <div class="addCase">
              <a-button
                type="primary"
                @click="
                  addCase(index, judgeCaseItem.input, judgeCaseItem.output)
                "
                >新增用例
              </a-button>
            </div>
          </div>
        </div>
      </a-form-item>
    </a-form-item>
    <div class="lastAddCase">
      <a-button type="primary" @click="addLastCase">新增用例</a-button>
    </div>
    <div class="lastAddCase" style="margin-top: 30px; margin-bottom: 30px">
      <a-button type="primary" @click="showSubmitProblemModal"
        >发布题目
      </a-button>
    </div>
    <a-modal
      :visible="submitProblemModal"
      @ok="submitProblem"
      @cancel="hideSubmitProblemModal"
      okText="Confirm"
      cancelText="Exit"
      unmountOnClose
    >
      <template #title> 消息</template>
      <div>你确定要发布题目嘛</div>
    </a-modal>
  </div>
</template>
<script setup>
import { computed, ref } from "vue";
import { Message } from "@arco-design/web-vue";
import StringUtil from "@/util/StringUtil";
import { postProblem } from "@/api/ProblemApi";
import router from "@/router";
import { Left } from "@icon-park/vue-next";
import { routes } from "vue-router/auto-routes";
import { useRoute } from "vue-router";

const route = useRoute();

var submitProblemModal = ref(false);

const returnButtonIsHovered = ref(false);
const ifShowReturnButton = computed(() => {
  if (route.params.id != null) {
    return true;
  }
  return false;
});

var form = ref({
  name: "A+B problem",
  tags: ["模拟"],
  introduction: "",
  difficulty: "简单",
  text: "",
  timeLimit: 1500,
  memoryLimit: 100,
  judgeCase: [
    {
      input: "1 2",
      output: "3",
    },
    {
      input: "1145141919810 10",
      output: "1145141919820",
    },
  ],
});

const deleteCase = (index) => {
  form.value.judgeCase.splice(index, 1);
};

const addCase = (index, input, output) => {
  form.value.judgeCase.splice(index + 1, 0, {
    input: "",
    output: "",
  });
};

const addLastCase = () => {
  form.value.judgeCase.push({
    input: "",
    output: "",
  });
};

const showSubmitProblemModal = () => {
  console.log("发布弹框显示");
  submitProblemModal.value = true;
};

const hideSubmitProblemModal = () => {
  submitProblemModal.value = false;
};

const submitProblem = () => {
  submitProblemModal.value = false;
  if (StringUtil.isBlank(form.value.name)) {
    Message.error("题目名称不能为空");
  }
  postProblem(form.value)
    .then((res) => {
      console.log(res.data);
      Message.success("发布成功");
    })
    .catch((error) => {
      console.log(error);
      Message.error("操作失败,服务器繁忙");
    });
  router.push("/admin/manage/problem");
};
</script>

<style>
.container {
  display: flex;
  flex-direction: column;
  width: 1000px;
  background-color: white;
  padding-top: 10px;
  padding-bottom: 10px;
  margin-top: 20px;
  border-radius: 20px;
}

.container .markdown-editor {
  background-color: yellow;
  margin-left: 50px;
  margin-right: 50px;
}

.judgeCase {
  margin-left: 40px;
  display: flex;
}

.caseText {
  width: 300px;
  margin-right: 10px;
}

.caseTextArea {
  height: 200px;
}

.deleteOrAddCase {
  height: 100px;
  width: 120px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.deleteOrAddCaseContainer {
  height: 90px;
  width: 120px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.addCase {
  display: flex;
  justify-content: center;
  margin-top: 12px;
  margin-bottom: 12px;
}

.return-container {
  display: flex;
  align-items: center;
  text-align: left;
  margin-left: 20px;
  margin-top: 10px;
  margin-bottom: 10px;
}
</style>
