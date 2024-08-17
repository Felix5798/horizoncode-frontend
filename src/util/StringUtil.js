// StringUtil.js
const StringUtil = {
    isBlank: (str) => {
        // 首先检查是否为null或undefined
        if (str === null || str === undefined) {
            return true;
        }

        // 使用正则表达式检查字符串是否仅包含空白字符
        // \s 匹配任何空白字符，包括空格、制表符、换页符等
        // ^ 和 $ 确保字符串从头到尾都是空白字符
        return /^\s*$/.test(str);
    },
    // 你可以在这里添加更多的字符串工具函数
    // ...
};

// 导出StringUtil对象
export default StringUtil;