<template>
  <div id="monaco-editor" ref="codeEditorRef" style="text-align: left" />
</template>
<script setup>
import * as monaco from "monaco-editor";
import { onBeforeUnmount, onMounted, ref, toRaw, watch } from "vue";
import { editor as editorInstance } from "monaco-editor";

const codeEditorRef = ref();
const codeEditor = ref();

const props = defineProps({
  language: {
    type: String,
    required: true,
  },
  codeValue: {
    type: String,
  },
  handleChange: {
    type: Function,
    default: (v) => {},
  },
  readOnly: {
    type: Boolean,
    default: false,
  },
});
const codeValue = ref(props.codeValue);

onMounted(() => {
  if (!codeEditorRef.value) {
    return;
  }

  codeEditor.value = monaco.editor.create(codeEditorRef.value, {
    value: props.codeValue,
    language: props.language,
    automaticLayout: true,
    readOnly: props.readOnly,
    theme: "vs-dark",
  });

  codeEditor.value.onDidChangeModelContent(() => {
    props.handleChange(toRaw(codeEditor.value).getValue());
  });
});

// 更新编译器
watch(
  () => props.language,
  () => {
    monaco.editor.setModelLanguage(
      // 踩坑一定要使用toRaw
      toRaw(codeEditor.value).getModel(),
      props.language
    );
  }
);

// 在组件销毁前销毁编辑器实例
onBeforeUnmount(() => {
  if (codeEditor) {
    codeEditor.dispose();
  }
});
// Hover on each property to see its docs!
</script>
<style scoped></style>
