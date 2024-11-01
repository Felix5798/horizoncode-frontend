<template>
  <div class="main-body">
    <!--      <a-space direction="vertical" size="large">-->
    <!--        <a-input-search-->
    <!--          :style="{ width: '600px' }"-->
    <!--          placeholder="Please enter something"-->
    <!--          class="search-input"-->
    <!--          search-button-->
    <!--        >-->
    <!--          <template #button-icon>-->
    <!--            <icon-search />-->
    <!--          </template>-->
    <!--          <template #button-default> 搜索</template>-->
    <!--        </a-input-search>-->
    <!--      </a-space>-->
    <div class="article-body">
      <div
        class="article-head"
        style="display: flex; justify-items: flex-start"
      >
        <a-tabs
          :default-active-key="defaultChannel"
          v-model:active-key="currentChannel"
          @change="changeChannel"
        >
          <a-tab-pane
            :key="channel"
            :title="channel"
            v-for="channel in channelList"
          >
          </a-tab-pane>
        </a-tabs>
      </div>
      <div class="article-container" v-for="(item, index) in articleList">
        <div class="user-information-container">
          <a-avatar :size="32" class="avatar">
            <img alt="avatar" :src="item.authorAvatar" />
          </a-avatar>
          <div style="font-size: 16px; margin-left: 10px">
            {{ item.authorName }}
          </div>
        </div>
        <div class="article-title" @click="viewArticle(item)">
          {{ item.title }}
        </div>
        <div class="article-content" @click="viewArticle(item)">
          {{ item.briefContent }}
        </div>
        <div class="article-bottom">
          <like
            v-if="!item.ifLike"
            theme="outline"
            size="20"
            fill="#000000"
            @click="likeOperation(index)"
          />
          <like
            v-if="item.ifLike"
            theme="filled"
            size="20"
            fill="#ff0000"
            @click="likeOperation(index)"
          />
          <div style="font-size: 14px; margin-left: 6px; margin-top: 2px">
            {{ item.likeCount > 0 ? item.likeCount : "" }}
          </div>
          <star
            theme="filled"
            size="20"
            fill="#f8e71c"
            style="margin-left: 20px"
            v-if="item.ifCollect"
            @click="collectOperation(index)"
          />
          <star
            theme="outline"
            size="20"
            fill="#000000"
            style="margin-left: 20px"
            v-if="!item.ifCollect"
            @click="collectOperation(index)"
          />
          <div style="font-size: 14px; margin-left: 6px; margin-top: 2px">
            {{ item.collectCount > 0 ? item.collectCount : "" }}
          </div>
          <comment
            theme="outline"
            size="20"
            fill="#000000"
            style="margin-left: 20px; margin-top: 4px"
          />
          <div style="font-size: 14px; margin-left: 6px; margin-top: 2px">
            {{ item.commentCount > 0 ? item.commentCount : "" }}
          </div>
        </div>
      </div>
    </div>

    <div>
      <div class="hot-search-body">
        <div class="hot-search-title">全站热搜</div>
        <div class="hot-search-item" v-for="(item, index) in hotSearchList">
          <div
            class="hot-search-index"
            :style="{ color: getHotSearchIndexColor(index + 1) }"
          >
            {{ index + 1 }}
          </div>
          <div class="hot-search-content">{{ item.articleTitle }}</div>
          <div class="hot-search-popularity">
            {{ item.popularity }}
            <fire
              theme="filled"
              size="12"
              :fill="getHotSearchPopularityColor(index + 1)"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { useStore } from "vuex";
import { onMounted, onUnmounted, ref } from "vue";
import { Like } from "@icon-park/vue-next";
import { Star } from "@icon-park/vue-next";
import { Comment } from "@icon-park/vue-next";
import { Fire } from "@icon-park/vue-next";
import {
  articleLoad,
  articleLoadMore,
  getAllChannels,
  getHotSearchApi,
} from "@/api/ArticleApi";
import { Message } from "@arco-design/web-vue";
import {
  collectArticle,
  likeArticle,
  unCollectArticle,
  unlikeArticle,
} from "@/api/ArticleInteractionApi";
import { useRoute } from "vue-router"; // @ is an alias to /src
const store = useStore();
const articleList = ref([]);
const searchContent = ref();

const viewArticle = (record) => {
  window.open(`/article/${record.id}`, "_blank");
};

const likeOperation = (id) => {
  if (articleList.value[id].ifLike) {
    articleList.value[id].likeCount -= 1;
    articleList.value[id].ifLike = false;
    unlikeArticle(articleList.value[id].id)
      .then((res) => {
        if (res.data.code !== 200) {
          Message.error("取消点赞失败");
        }
      })
      .catch((error) => {
        Message.error("取消点赞失败");
      });
  } else {
    articleList.value[id].likeCount += 1;
    articleList.value[id].ifLike = true;
    likeArticle(articleList.value[id].id)
      .then((res) => {
        if (res.data.code !== 200) {
          Message.error("点赞失败");
        }
      })
      .catch((error) => {
        Message.error("点赞失败");
      });
  }
};
const collectOperation = (id) => {
  if (articleList.value[id].ifCollect) {
    articleList.value[id].collectCount -= 1;
    articleList.value[id].ifCollect = false;
    unCollectArticle(articleList.value[id].id)
      .then((res) => {
        if (res.data.code !== 200) {
          Message.error("取消收藏失败");
        }
      })
      .catch((error) => {
        Message.error("取消收藏失败");
      });
  } else {
    articleList.value[id].collectCount += 1;
    articleList.value[id].ifCollect = true;
    collectArticle(articleList.value[id].id)
      .then((res) => {
        if (res.data.code !== 200) {
          Message.error("收藏失败");
        }
      })
      .catch((error) => {
        Message.error("收藏失败");
      });
  }
};

const getHotSearchIndexColor = (index) => {
  if (index === 1) {
    return "red";
  } else if (index === 2) {
    return "#ff8000";
  } else if (index === 3) {
    return "#ffae00";
  } else {
    return "#9f9f9f";
  }
};
const getHotSearchPopularityColor = (index) => {
  if (index === 1) {
    return "red";
  } else if (index === 2) {
    return "#ff8000";
  } else if (index === 3) {
    return "#ffae00";
  } else {
    return "#9f9f9f";
  }
};

const hotSearchList = ref([
  {
    index: 1,
    content: "学习Java狠狠赚一笔",
    popularity: 5002,
  },
  {
    index: 2,
    content: "华为正式发布原生鸿蒙系统",
    popularity: 4523,
  },
  {
    index: 3,
    content: "面试官是前女友",
    popularity: 4003,
  },
  {
    index: 4,
    content: "字节跳动实习生攻击大模型",
    popularity: 3918,
  },
  {
    index: 5,
    content: "26届Java实习建议",
    popularity: 2108,
  },
  {
    index: 6,
    content: "程序员如何防止脱发",
    popularity: 1789,
  },
]);

const defaultChannel = null;
const channelList = ref([]);
const currentChannel = ref();
const currentLastArticleId = ref();
const route = useRoute();
const getCurrentChannel = (channel) => {
  console.log(channel);
};

const maxTime = ref();

const loading = ref(false);
const noMore = ref(false);
const loadMore = () => {
  getArticleLoadMore();
};

const getAllTags = () => {
  getAllChannels().then((res) => {
    if (res.data.code === 200) {
      channelList.value = res.data.data;
    }
  });
};

getAllTags();

// 处理滚动事件
const handleScroll = () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
    // 当滚动到接近底部时触发
    console.log("load more");
  }
};

const getArticleLoad = () => {
  var articleDto = {
    type: 1,
    maxTime: maxTime.value,
    size: null,
    channel: currentChannel.value,
    searchContent: searchContent.value,
  };
  articleLoad(articleDto)
    .then((res) => {
      if (res.data.code === 200) {
        if (res.data.data === null) {
          ifLoadAll.value = true;
          articleList.value = null;
          console.log("null");
          return;
        }
        articleList.value = res.data.data.articleHomeVoList;

        maxTime.value = res.data.data.maxTime;
        currentLastArticleId.value = res.data.data.lastArticleId;
      }
    })
    .catch((err) => {
      Message.error(err.message);
    });
};

const changeChannel = () => {
  currentLastArticleId.value = null;
  maxTime.value = null;
  ifLoadAll.value = false;
  getArticleLoad();
};

const ifLoadAll = ref(false);

const getArticleLoadMore = () => {
  if (ifLoadAll.value) {
    return;
  }
  var articleDto = {
    type: 1,
    maxTime: maxTime.value,
    size: null,
    channel: currentChannel.value,
    searchContent: searchContent.value,
  };
  articleLoadMore(articleDto)
    .then((res) => {
      if (res.data.code === 200) {
        if (res.data.data === null) {
          ifLoadAll.value = true;
          return;
        }
        if (res.data.data.lastArticleId !== currentLastArticleId.value) {
          maxTime.value = res.data.data.maxTime;
          var currentArticleList = [
            ...articleList.value,
            ...res.data.data.articleHomeVoList,
          ];
          articleList.value = currentArticleList;
          currentLastArticleId.value = res.data.data.lastArticleId;
        }
      }
    })
    .catch((err) => {
      Message.error(err.message);
    });
};

const getHotSearch = () => {
  getHotSearchApi()
    .then((res) => {
      if (res.data.code === 200) {
        hotSearchList.value = res.data.data;
      }
    })
    .catch((err) => {});
};
getHotSearch();
// 添加滚动事件监听器
onMounted(() => {
  console.log("初始化");
  window.addEventListener("scroll", function () {
    // 获取文档的总高度
    var docHeight = document.documentElement.scrollHeight;

    // 获取视口的高度
    var viewportHeight = window.innerHeight;

    // 获取当前滚动位置
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // 检查是否滚动到底部
    if (scrollTop + viewportHeight + 5 >= docHeight) {
      console.log("滚动条已滚动到底部");
      loadMore();
      // 在这里添加你希望在滚动到底部时执行的代码
    }
  });
  if (route.params != null) {
    searchContent.value = route.params.content;
    console.log("route:", route.params.content);
  }
  getArticleLoad();
});

// 移除滚动事件监听器
onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>
<style>
.submit-article {
  width: 800px;
  height: 180px;
  margin-top: 30px;
  background: #ffffff;
  border-radius: 12px; /* 圆角的半径，可以根据需要调整 */
}

@media screen and (max-width: 1400px) {
  .main-body {
    display: flex;
    align-items: flex-start;
  }
}

.article-head {
  margin-top: 10px;
  margin-bottom: 20px;
}

.article-body {
  width: 700px;
  margin-top: 20px;
  border-radius: 12px; /* 圆角的半径，可以根据需要调整 */
}

.article-container {
  width: 700px;
  margin-top: 20px;
  background-color: #ffffff;
  border-radius: 12px;
  border: 1px solid #bdbdbd;
}

.main-body {
  display: flex;
  justify-content: center;
}
.user-information-container {
  width: 100%;
  margin-top: 10px;
  margin-left: 20px;
  display: flex;
  height: 36px;
  align-items: center;
}

.article-content {
  display: flex;
  align-items: flex-start;
  height: 64px;

  margin-top: 10px;
  margin-left: 20px;
  margin-right: 20px;
  margin-bottom: 10px;
  width: 650px;
  overflow: hidden; /* 隐藏溢出的内容 */
  white-space: normal; /* 允许换行 */
  word-break: break-word; /* 单词过长时在合适位置断行 */
}

.article-title {
  margin-top: 4px;
  font-size: 16px;
  font-family: "Microsoft YaHei", "Heiti SC", "SimHei", sans-serif; /* 设置黑体字体族 */
  font-weight: bold;
  margin-left: 20px;
  display: flex;
  align-items: flex-start;
}

.article-title:hover {
  cursor: pointer;
}

.article-content:hover {
  cursor: pointer;
}

.article-bottom {
  width: 100%;
  margin-top: 8px;
  margin-bottom: 8px;
  margin-left: 20px;
  display: flex;
  height: 36px;
  align-items: center;
}

.hot-search-body {
  width: 290px;
  height: auto;
  margin-left: 50px;
  margin-top: 40px;
  background: #ffffff;
  border: 1px solid #bdbdbd;
  border-radius: 8px; /* 圆角的半径，可以根据需要调整 */
  padding-bottom: 5px;
}
.search-input {
  margin-top: 40px;
  margin-bottom: 30px;
}
.hot-search-title {
  height: 30px;
  background-color: #ffd4fa;
  font-size: 16px;
  font-family: "Microsoft YaHei", "Heiti SC", "SimHei", sans-serif; /* 设置黑体字体族 */
  font-weight: bold;
  display: flex;
  align-items: flex-start;
  padding-top: 10px;
  padding-left: 15px;
  overflow: hidden;
  border-top-left-radius: 8px; /* 左上角圆角 */
  border-top-right-radius: 8px; /* 右上角圆角 */
  margin-bottom: 4px;
}
.hot-search-item {
  margin: 4px;

  padding-top: 8px;
  padding-bottom: 8px;
  font-size: 16px;
  display: flex;
  align-items: center;

  padding-left: 12px;
}
.hot-search-item:hover {
  background-color: #f3f3f3;
  cursor: pointer; /* 鼠标滑过时背景颜色变为灰色 */
}
.hot-search-index {
  font-size: 16px;
  font-family: "Microsoft YaHei", "Heiti SC", "SimHei", sans-serif; /* 设置黑体字体族 */
  font-weight: bold;
  margin-left: 5px;
}
.hot-search-content {
  width: 170px;
  font-size: 16px;
  margin-left: 15px;
  overflow: hidden; /* 隐藏溢出的内容 */
  white-space: normal; /* 允许换行 */
  word-break: break-word; /* 单词过长时在合适位置断行 */
}
.hot-search-popularity {
  margin-right: 10px;
  margin-left: auto;
  font-size: 12px;
}
</style>
