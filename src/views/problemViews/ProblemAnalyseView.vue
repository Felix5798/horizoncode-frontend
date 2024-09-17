<template>
  <div class="data-header"></div>
  <h2>个人做题数据分析</h2>
  <div class="accept-problem-container"></div>
  <div ref="chartContainer" style="width: 100%; height: 400px"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import VChart from "@visactor/vchart";

const chartContainer = ref(null);

const acceptData = ref({
  acceptNum: 50,
  total: 1000,
  easyNum: 18,
  middleNum: 24,
  hardNum: 8,
  easyTotal: 300,
  middleTotal: 400,
  hardTotal: 300,
});

const spec = {
  type: "pie",
  data: [
    {
      id: "id0",
      values: [
        {
          type: "简单",
          value: acceptData.value.easyNum,
          text: acceptData.value.easyNum + "/" + acceptData.value.easyTotal,
        },
        {
          type: "中等",
          value: acceptData.value.middleNum,
          text: acceptData.value.middleNum + "/" + acceptData.value.middleTotal,
        },
        {
          type: "困难",
          value: acceptData.value.hardNum,
          text: acceptData.value.hardNum + "/" + acceptData.value.hardTotal,
        },
      ],
    },
  ],
  outerRadius: 0.8,
  innerRadius: 0.5,
  padAngle: 0.6,
  valueField: "value",
  categoryField: "type",
  color: ["#24b348", "orange", "red"],
  pie: {
    style: {
      cornerRadius: 10,
    },
    state: {
      hover: {
        outerRadius: 0.85,
        stroke: "#000",
        lineWidth: 1,
      },
      selected: {
        outerRadius: 0.85,
        stroke: "#000",
        lineWidth: 1,
      },
    },
  },
  label: {
    visible: true,
  },
  tooltip: {
    mark: {
      content: [
        {
          key: (datum) => datum["type"],
          value: (datum) => datum["text"],
        },
      ],
    },
  },
  indicator: {
    visible: true,
    trigger: "select",
    title: {
      visible: true,
      style: {
        fontSize: 18,
        text: (data) => {
          if (data) {
            const value = data["type"];
            return value ? value : null;
          }
          return "通过";
        },
      },
    },
    content: [
      {
        visible: true,
        style: {
          fontSize: 18,
          text: (data) => {
            if (data) {
              const value = data["value"];
              return value ? `${value}%` : null;
            }
            return acceptData.value.acceptNum + "/" + acceptData.value.total;
          },
        },
      },
    ],
  },
};

let vchart = null;

onMounted(() => {
  if (chartContainer.value) {
    vchart = new VChart(spec, { dom: chartContainer.value });
    vchart.renderSync();
  }
});

onBeforeUnmount(() => {
  if (vchart) {
    vchart.destroy(); // 销毁图表实例，避免内存泄漏
  }
});
</script>

<style scoped>
.data-header {
  margin-top: 10vh;
}

.accept-problem-container {
  margin-top: 5vh;
}
/* 您可以在这里添加图表容器的样式 */
</style>
