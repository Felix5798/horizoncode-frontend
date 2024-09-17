<template>
  <div class="about">
    <div class="search-container">
      <a-dropdown-button
        class="problem-list-button"
        size="large"
        @select="selectProblemList"
        :trigger-props="{ updateAtScroll: true }"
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
          getDifficultText(record.difficulty)
        }}</span>
      </template>
      <template #acceptRateSlot="{ record }">
        <span :style="{}">{{ getAcceptRateText(record.acceptRate) }}</span>
      </template>
      <template #statusSlot="{ record }">
        <check-small
          v-if="record.status === 2"
          theme="filled"
          size="20"
          fill="#24b348"
        />
        <close-small
          v-if="record.status === 1"
          theme="filled"
          size="20"
          fill="#ff4000"
        />
      </template>
    </a-table>
    <div class="pagination-container">
      <a-pagination
        :page-size="10"
        @change="selectProblem"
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
import { getAllTags, listRequiredProblem } from "@/api/ProblemApi";
import { Message } from "@arco-design/web-vue";

const router = useRouter();

const columns = reactive([
  {
    title: "",
    dataIndex: "status",
    slotName: "statusSlot",
    width: 50,
    sortable: {
      sortDirections: ["ascend", "descend"],
    },
  },
  {
    title: "题号",
    dataIndex: "id",
    width: 100,
    sortable: {
      sortDirections: ["ascend", "descend"],
    },
  },
  {
    title: "题目名称",
    dataIndex: "name",
    slotName: "nameSlot",
    width: 400,
    sortable: {
      sortDirections: ["ascend", "descend"],
    },
  },
  {
    title: "标签",
    dataIndex: "tags",
    slotName: "tagSlot",
    width: 200,
  },
  {
    title: "难度",
    dataIndex: "difficulty",
    slotName: "difficultySlot",
    width: 100,
    sortable: {
      sortDirections: ["ascend", "descend"],
    },
  },

  {
    title: "提交数",
    dataIndex: "submitTotal",
    width: 100,
    sortable: {
      sortDirections: ["ascend", "descend"],
    },
  },
  {
    title: "通过数",
    dataIndex: "acceptTotal",
    width: 100,
    sortable: {
      sortDirections: ["ascend", "descend"],
    },
  },
  {
    title: "通过率",
    dataIndex: "acceptRate",
    width: 100,
    slotName: "acceptRateSlot",
    sortable: {
      sortDirections: ["ascend", "descend"],
    },
  },
]);
const data = ref([]);
const getDifficultyTextColor = (text) => {
  switch (text) {
    case 1:
      return "#24b348";
    case 2:
      return "orange";
    case 3:
      return "red";
    default:
      return "black";
  }
};

const getDifficultText = (difficulty) => {
  switch (difficulty) {
    case 3:
      return "困难";
    case 2:
      return "中等";
    case 1:
      return "简单";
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

const getAcceptRateText = (acceptRate) => {
  if (acceptRate === -1) {
    return "-----";
  }
  return `${acceptRate.toFixed(2)}%`;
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
const checkTagList = ref([]);
const hoverTagList = ref([]);
const allTagList = ref([]);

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
    problemListName: problemList.value,
    status: status.value,
    difficulty: difficulty.value,
    tags: checkTagList.value,
    problemName: problemName.value,
    pageSize: page.value.pageSize,
    currentPage: page.value.currentPage,
  };
  listRequiredProblem(selectProblemDto).then((res) => {
    if (res.data.code === 200) {
      data.value = res.data.data;
      page.value.total = res.data.total;
      return;
    }
    Message.error("服务器繁忙，无法获取题目信息");
  });
};

getAllTags().then((res) => {
  if (res.data.code === 200) {
    allTagList.value = res.data.data;
    return;
  }
  Message.error("无法获取全部的标签信息,抱歉");
});
selectProblem();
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
