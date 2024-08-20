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

const acceptNum = ref(324);
const totalNum = ref(3201);

const easyNum = ref(102);
const middleNum = ref(150);
const hardNum = ref(72);

const spec = {
  type: "pie",
  data: [
    {
      name: "data1",
      values: [
        { value: `${easyNum.value}`, name: "A", radius: 100 },
        { value: `${middleNum.value}`, name: "B", radius: 100 },
        { value: `${hardNum.value}`, name: "C", radius: 100 },
      ],
    },
  ],
  valueField: "value",
  categoryField: "name",
  seriesField: "name",
  radius: 0.8,
  innerRadius: 0.5,
  startAngle: -90,
  endAngle: 250,
  pie: {
    style: {
      outerRadius: (datum) => datum.radius,
      innerRadius: () => 60,
      cornerRadius: 2,
    },
  },
  animationNormal: {
    pie: [
      {
        startTime: 100,
        loop: 0,
        timeSlices: [
          {
            effects: {
              channel: {
                fillOpacity: { to: 0.3 },
              },
            },
            duration: 500,
          },
        ],
      },
      {
        loop: true,
        startTime: 800,
        oneByOne: true,
        timeSlices: [
          {
            effects: {
              channel: {
                fillOpacity: { to: 1 },
                outerRadius: { to: (datum) => datum.radius + 10 },
              },
            },
            duration: 500,
          },
          {
            effects: {
              channel: {
                fillOpacity: { to: 1 },
                outerRadius: { to: (datum) => datum.radius + 10 },
              },
              easing: "linear",
            },
            duration: 500,
          },
          {
            effects: {
              channel: {
                fillOpacity: { to: 1 },
                outerRadius: { to: (datum) => datum.radius + 10 },
              },
            },
            duration: 500,
          },
        ],
      },
    ],
  },
  tooltip: {
    visible: false,
  },
  indicator: {
    id: "indicator",
    visible: true,
    fixed: true,
    content: [
      {
        visible: true,
        style: {
          fontSize: 20,
          text: `${acceptNum.value}/${totalNum.value}`,
          fillOpacity: 0.8,
          fontWeight: 600,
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
