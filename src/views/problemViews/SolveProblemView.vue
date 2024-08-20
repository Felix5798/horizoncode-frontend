<template>
  <div class="solveProblemView">
    <div class="problem-description-container">
      <a-radio-group
        type="button"
        default-value="description"
        class="problem-header"
      >
        <a-radio value="description" style="margin-left: 5px">题目描述</a-radio>
        <a-radio value="answer">题解</a-radio>
        <a-radio>提交记录</a-radio>
      </a-radio-group>

      <div class="problem-description">
        <v-md-editor v-model="problem.name" mode="preview"></v-md-editor>
        <div class="tag-container">
          <a-tag
            style="margin: 0px 0px 0px 10px"
            :color="selectColor(problem.dfficulty)"
            v-if="problem.dfficulty"
          >
            {{ problem.dfficulty }}
          </a-tag>
          <a-tag style="margin: 0px 0px 0px 10px" v-for="tag in problem.tags">
            {{ tag }}
          </a-tag>
        </div>
        <v-md-editor v-model="problem.description" mode="preview"></v-md-editor>
      </div>
    </div>
    <div class="problem-solve-container">
      <div class="monaco-editor-container">
        <div class="code-header">
          <Code
            theme="filled"
            size="20"
            style="margin-left: 6px; margin-right: 4px"
            fill="#58cf16"
          />
          代码
        </div>
        <div class="language-choose-container">
          <a-select
            defaultValue="c"
            :style="{
              width: '120px',
              backgroundColor: 'white',
              marginLeft: '3px',
              marginBottom: '3px',
              marginTop: '10px',
            }"
            v-model:model-value="languageView"
            placeholder="Please select ..."
          >
            <a-option>c</a-option>
            <a-option>c++</a-option>
            <a-option>java</a-option>
            <a-option>python</a-option>
            <a-option>go</a-option>
            <a-option>javascript</a-option>
          </a-select>
        </div>
        <MonacoEditor
          :language="language"
          :codeValue="codeValue"
          :handle-change="handleChange"
          style="margin-top: 12px; min-height: 66vh; min-width: 400px"
        />
        <a-button
          type="primary"
          shape="round"
          style="margin-top: 10px"
          @click="submitProblem"
          >提交题目</a-button
        >
      </div>
    </div>
  </div>
</template>
<script setup>
import MonacoEditor from "@/components/MonacoEditor.vue";
import { Code } from "@icon-park/vue-next";
import { computed, ref, watch } from "vue";
import router from "@/router";
const problem = {
  name: "## 114.张三的背包",
  dfficulty: "简单",
  tags: ["动态规划", "背包", "01背包"],
  description: `
这是一个段落，可以在这里写一些文字asdf asdf sadf asdf sad sadf asdf dsaf sadf sa fsadf dsaf aasdf asdf asdf asdf asdf asdf asdf 。
## 标题二
这是另一个段落。
### 标题三
这是一个列表：
- 项目一
- 项目二
- 项目三
### 标题四
这是一个表格：
| 列1 | 列2 | 列3 |
| --- | --- | --- |
| 1   | 2   | 3   |
| 4   | 5   | 6   |
##### 标题五
这是一个链接：[Google](https://www.google.com/)`,
};
const selectColor = (difficulty) => {
  switch (difficulty) {
    case "简单":
      return "green";
    case "中等":
      return "orange";
    case "困难":
      return "red";
  }
};

const language = ref("c");
const languageView = ref("c");

const submitProblem = () => {
  console.log(codeValue.value);
  router.push("/problem/record/1");
};
const codeValue = ref(
  "#include <stdio.h>\n" +
    "\n" +
    "int main() {\n" +
    '    printf("Hello, World!\\n");\n' +
    "    return 0;\n" +
    "}\n"
);

const handleChange = (v) => {
  codeValue.value = v;
};

watch(languageView, (newValue) => {
  language.value = newValue;
  if (newValue === "c++") {
    language.value = "cpp";
  }
  switch (newValue) {
    case "c++":
      codeValue.value =
        "#include <iostream>\n" +
        "\n" +
        "int main() {\n" +
        '    std::cout << "Hello, World!" << std::endl;\n' +
        "    return 0;\n" +
        "}\n";
      break;
    case "java":
      codeValue.value =
        "public class Main {\n" +
        "    public static void main(String[] args) {\n" +
        '        System.out.println("Hello, World!");\n' +
        "    }\n" +
        "}\n";
      break;
    case "python":
      codeValue.value = 'print("Hello, World!")\n';
      break;
    case "go":
      codeValue.value =
        "package main\n" +
        "\n" +
        'import "fmt"\n' +
        "\n" +
        "func main() {\n" +
        '    fmt.Println("Hello, World!")\n' +
        "}\n";
      break;
    case "javascript":
      codeValue.value =
        "package main\n" +
        "\n" +
        'import "fmt"\n' +
        "\n" +
        "func main() {\n" +
        '    fmt.Println("Hello, World!")\n' +
        "}\n";
  }
});
</script>
<style>
.solveProblemView {
  width: 100vw;
  display: flex;
}
.problem-description-container {
  width: 49vw;
  margin-left: 1vw;
  margin-top: 2vh;
  border: 2px solid #f3f3f3;
  height: 82vh;
  border-radius: 15px 15px 15px 15px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  overflow-x: hidden;
  overflow-y: hidden;
}
.problem-solve-container {
  width: 48vw;
}
.divider-demo {
  display: flex;
  width: 560px;
}

.problem-header {
}

.problem-description {
  width: 49vw;
  overflow-y: scroll;
  display: flex;
  flex-direction: column;
}

.title-container {
  margin-top: 2px;
  height: 15px;
  background-color: red;
  width: 45vw;
}

.tag-container {
  width: 45vw;
  margin-left: 30px;
}

.v-md-editor h2 {
  border-bottom: none !important; /* 强制去掉下划线 */
  text-decoration: none !important; /* 强制去掉文字装饰 */
  margin-bottom: 0px !important;
  margin-top: 0px !important;
  padding-top: 0px !important;
  padding-bottom: 0px !important;
}

.monaco-editor-container {
  margin-top: 2vh;
  margin-left: 1vw;
  height: 82vh;
  border-radius: 15px 15px 15px 15px;
  border: 2px solid #f3f3f3;
  overflow-x: hidden;
  overflow-y: hidden;
  background-color: #f3f3f3;
}

.code-header {
  height: 4vh;
  background-color: #f3f3f3;
  display: flex;
  align-items: center;
}

.language-choose-container {
  height: 4vh;
  display: flex;
  align-items: center;
  background-color: #f3f3f3;
}
</style>
