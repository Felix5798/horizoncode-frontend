<script setup>
import { ref } from "vue";
import { Comment, Like, Star, Delete } from "@icon-park/vue-next";
import {
  IconHeart,
  IconMessage,
  IconStar,
  IconStarFill,
  IconHeartFill,
} from "@arco-design/web-vue/es/icon";
import { getArticleById } from "@/api/ArticleApi";
import { Message } from "@arco-design/web-vue";
import { useRoute } from "vue-router";
import store from "@/store";
import {
  collectArticle,
  deleteCommentApi,
  deleteReplyApi,
  getCommentApi,
  likeArticle,
  likeComment,
  likeReply,
  publishCommentApi,
  publishReplyApi,
  unCollectArticle,
  unlikeArticle,
  unLikeComment,
  unLikeReply,
} from "@/api/ArticleInteractionApi";
const ifPublish = ref(true);
const route = useRoute();
const article = ref();

const commentList = ref([]);

const likeOperation = () => {
  if (article.value.ifLike) {
    article.value.ifLike = false;
    article.value.likeCount--;
    unlikeArticle(article.value.id)
      .then((res) => {
        if (res.data.code !== 200) {
          Message.error("取消点赞失败");
        }
      })
      .catch((error) => {
        Message.error("取消点赞失败");
      });
  } else {
    article.value.ifLike = true;
    article.value.likeCount++;
    likeArticle(article.value.id)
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

const collectOperation = () => {
  if (article.value.ifCollect) {
    article.value.ifCollect = false;
    article.value.collectCount--;
    unCollectArticle(article.value.id)
      .then((res) => {
        if (res.data.code !== 200) {
          Message.error("取消收藏失败");
        }
      })
      .catch((error) => {
        Message.error("取消收藏失败");
      });
  } else {
    article.value.ifCollect = true;
    article.value.collectCount++;
    collectArticle(article.value.id)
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

const currentReplyIndex = ref({
  outerIndex: null,
  innerIndex: null,
});

const ifReplyBoxShow = (outerIndex, innerIndex) => {
  if (
    currentReplyIndex.value.outerIndex === null &&
    currentReplyIndex.value.innerIndex === null
  ) {
    return false;
  }
  if (
    currentReplyIndex.value.outerIndex !== null &&
    currentReplyIndex.value.outerIndex !== outerIndex
  ) {
    return false;
  }
  if (
    currentReplyIndex.value.innerIndex !== null &&
    currentReplyIndex.value.innerIndex !== innerIndex
  ) {
    return false;
  }
  if (currentReplyIndex.value.innerIndex === null && innerIndex !== null) {
    return false;
  }
  return true;
};

const commentReplyBoxShow = (outerIndex, innerIndex) => {
  currentReply.value = "";
  currentReplyIndex.value.outerIndex = outerIndex;
  currentReplyIndex.value.innerIndex = innerIndex;
};

const commentReplyBoxUnShow = () => {
  currentReply.value = "";
  currentReplyIndex.value.outerIndex = null;
  currentReplyIndex.value.innerIndex = null;
};

const onLikeCommentChange = (item) => {
  if (!item.ifLike) {
    likeComment(item.id)
      .then((res) => {
        if (res.data.code === 200) {
          item.ifLike = true;
          item.likeCount++;
        } else {
          Message.error("点赞失败");
        }
      })
      .catch((err) => {
        Message.error("点赞失败");
      });
  } else {
    unLikeComment(item.id)
      .then((res) => {
        if (res.data.code === 200) {
          item.ifLike = false;
          item.likeCount--;
        } else {
          Message.error("取消点赞失败");
        }
      })
      .catch((err) => {
        Message.error("取消点赞失败");
      });
  }
};

const onLikeReplyChange = (item) => {
  console.log("点赞回复");
  console.log(item);
  if (!item.ifLike) {
    likeReply(item.id)
      .then((res) => {
        if (res.data.code === 200) {
          item.ifLike = true;
          item.likeCount++;
        } else {
          Message.error("点赞失败");
        }
      })
      .catch((err) => {
        Message.error("点赞失败");
      });
  } else {
    unLikeReply(item.id)
      .then((res) => {
        if (res.data.code === 200) {
          item.ifLike = false;
          item.likeCount--;
        } else {
          Message.error("取消点赞失败");
        }
      })
      .catch((err) => {
        Message.error("取消点赞失败");
      });
  }
};

const currentComment = ref("");

const currentReply = ref("");

// const getAuthorAndReply = (item) => {
//   if (item.replyAuthorName === null || item.replyAuthorName === "") {
//     return item.author;
//   }
//   return item.author + "\n" + "回复:@" + item.replyAuthorName;
// };

const replyComment = (outerIndex, content) => {
  var replyDto = {
    articleId: route.params.id,
    content: content,
    commentId: commentList.value[outerIndex].id,
  };
  publishReplyApi(replyDto)
    .then((res) => {
      article.value.commentCount++;
      getComment();
    })
    .catch((err) => {
      Message.error("评论失败!");
    });
  currentReplyIndex.value.innerIndex = null;
  currentReplyIndex.value.outerIndex = null;
};

const replyCommentReply = (
  outerIndex,
  content,
  replyAuthorId,
  replyAuthorName
) => {
  var replyDto = {
    articleId: route.params.id,
    content: content,
    commentId: commentList.value[outerIndex].id,
    replyUserId: replyAuthorId,
  };
  publishReplyApi(replyDto)
    .then((res) => {
      if (res.data.code === 200) {
        article.value.commentCount++;
        getComment();
      }
    })
    .catch((err) => {
      Message.error("评论失败!");
    });
  currentReplyIndex.value.innerIndex = null;
  currentReplyIndex.value.outerIndex = null;
};

const publishComment = () => {
  var articleId = route.params.id;
  var commentDto = {
    articleId: articleId,
    content: currentComment.value,
  };
  publishCommentApi(commentDto)
    .then((res) => {
      article.value.commentCount++;
      getComment();
    })
    .catch((err) => {
      Message.error("评论失败!");
    });
};

const getComment = () => {
  getCommentApi(route.params.id).then((res) => {
    if (res.data.code === 200) {
      commentList.value = res.data.data;
    }
  });
};

getComment();

const deleteComment = (outerIndex) => {
  var deleteCommentDto = {
    articleId: route.params.id,
    commentId: commentList.value[outerIndex].id,
  };

  deleteCommentApi(deleteCommentDto)
    .then((res) => {
      if (res.data.code !== 200) {
        Message.error("删除失败");
      } else {
        getComment();
        article.value.commentCount--;
      }
    })
    .catch((err) => {
      Message.error("删除失败");
    });
};

const deleteCommentReply = (outerIndex, innerIndex) => {
  var deleteReplyDto = {
    articleId: route.params.id,
    replyId: commentList.value[outerIndex].replyVoList[innerIndex].id,
  };

  deleteReplyApi(deleteReplyDto)
    .then((res) => {
      if (res.data.code !== 200) {
        Message.error("删除失败");
      } else {
        getComment();
        article.value.commentCount--;
      }
    })
    .catch((err) => {
      Message.error("删除失败");
    });
};

const deleteCommentModalVisible = ref(false);

const handleCancel = () => {
  deleteCommentModalVisible.value = false;
};

const confirmDelete = () => {
  if (indexToDelete.value.outerIndex === null) {
    return;
  }
  if (indexToDelete.value.innerIndex === null) {
    deleteComment(indexToDelete.value.outerIndex);
    return;
  } else {
    deleteCommentReply(
      indexToDelete.value.outerIndex,
      indexToDelete.value.innerIndex
    );
  }
};

const tryDelete = (outerIndex, innerIndex) => {
  indexToDelete.value.innerIndex = innerIndex;
  indexToDelete.value.outerIndex = outerIndex;
  deleteCommentModalVisible.value = true;
};

const indexToDelete = ref({
  outerIndex: null,
  innerIndex: null,
});

const selectArticleById = () => {
  console.log(route.params.id);
};

const getArticleView = () => {
  getArticleById(route.params.id)
    .then((res) => {
      if (res.data.code === 200) {
        article.value = res.data.data;
      }
    })
    .catch((err) => {
      Message.error(err.message);
    });
};

getArticleView();

const getShow = (item) => {
  var show = item.userName;
  if (
    item.replyUserName !== undefined &&
    item.replyUserName !== null &&
    item.replyUserName !== ""
  ) {
    show += " 回复@";
    show += item.replyUserName;
  }

  return show;
};

selectArticleById();
</script>

<template>
  <div class="article-main-container">
    <div class="article-view-container">
      <div class="user-information-container">
        <a-avatar :size="32" class="avatar">
          <img alt="avatar" :src="article.authorAvatar" />
        </a-avatar>
        <div style="font-size: 16px; margin-left: 10px">
          {{ article.authorName }}
        </div>
      </div>
      <div class="article-view-title">
        {{ article.title }}
      </div>
      <div class="article-view-content">
        <div class="content ql-editor" v-html="article.content" />
      </div>
      <div class="article-view-bottom" v-if="ifPublish">
        <like
          v-if="!article.ifLike"
          theme="outline"
          size="20"
          fill="#000000"
          @click="likeOperation"
        />
        <like
          v-if="article.ifLike"
          theme="filled"
          size="20"
          fill="#ff0000"
          @click="likeOperation"
        />
        <div style="font-size: 14px; margin-left: 6px; margin-top: 2px">
          {{ article.likeCount > 0 ? article.likeCount : "" }}
        </div>
        <star
          theme="filled"
          size="20"
          fill="#f8e71c"
          style="margin-left: 20px"
          v-if="article.ifCollect"
          @click="collectOperation"
        />
        <star
          theme="outline"
          size="20"
          fill="#000000"
          style="margin-left: 20px"
          v-if="!article.ifCollect"
          @click="collectOperation"
        />
        <div style="font-size: 14px; margin-left: 6px; margin-top: 2px">
          {{ article.collectCount > 0 ? article.collectCount : "" }}
        </div>
        <comment
          theme="outline"
          size="20"
          fill="#000000"
          style="margin-left: 20px; margin-top: 4px"
        />
        <div style="font-size: 14px; margin-left: 6px; margin-top: 2px">
          {{ article.commentCount > 0 ? article.commentCount : "" }}
        </div>
      </div>
    </div>
    <div style="align-items: center">
      <a-textarea
        placeholder="请输入评论"
        v-model:model-value="currentComment"
        :auto-size="{
          minRows: 2,
          maxRows: 3,
        }"
        style="margin-top: 30px; margin-bottom: 20px; font-size: 16px"
      />
      <div
        style="
          display: flex; /* 将父级设置为 flex 容器 */
          justify-content: center; /* 水平居中对齐 */
        "
      >
        <a-button
          type="primary"
          style="margin-bottom: 20px"
          @click="publishComment"
          >发布评论</a-button
        >
      </div>
    </div>
    <div
      class="article-comment-container"
      v-for="(item, outerIndex) in commentList"
    >
      <a-comment
        :author="item.userName"
        :avatar="item.userAvatar"
        :content="item.content"
        :datetime="item.dateTime"
        align="left"
      >
        <template #actions>
          <span class="action" key="heart" @click="onLikeCommentChange(item)">
            <span v-if="item.ifLike">
              <IconHeartFill :style="{ color: '#f53f3f' }" />
            </span>
            <span v-else>
              <IconHeart />
            </span>
            {{ item.likeCount > 0 ? item.likeCount : "" }}
          </span>
          <span class="action" @click="commentReplyBoxShow(outerIndex, null)">
            <IconMessage /> 回复
          </span>
          <span
            v-if="item.canDelete"
            class="action"
            @click="tryDelete(outerIndex, null)"
          >
            <delete theme="filled" size="14" fill="#000000" />
            删除
          </span>
        </template>
        <a-comment
          align="right"
          v-if="ifReplyBoxShow(outerIndex, null)"
          style="width: 500px; margin-bottom: 5px"
        >
          <template #actions>
            <a-button key="0" type="secondary" @click="commentReplyBoxUnShow()">
              取消
            </a-button>
            <a-button
              key="1"
              type="primary"
              @click="replyComment(outerIndex, currentReply)"
            >
              回复</a-button
            >
          </template>
          <template #content>
            <a-input
              placeholder="请输入评论"
              v-model:model-value="currentReply"
            />
          </template>
        </a-comment>
        <div v-for="(item, innerIndex) in item.replyVoList">
          <a-comment
            :author="getShow(item)"
            :avatar="item.userAvatar"
            :content="item.content"
            :datetime="item.dateTime"
            align="left"
          >
            <template #actions>
              <span class="action" key="heart" @click="onLikeReplyChange(item)">
                <span v-if="item.ifLike">
                  <IconHeartFill :style="{ color: '#f53f3f' }" />
                </span>
                <span v-else>
                  <IconHeart />
                </span>
                {{ item.likeCount > 0 ? item.likeCount : "" }}
              </span>
              <span
                class="action"
                @click="commentReplyBoxShow(outerIndex, innerIndex)"
              >
                <IconMessage /> 回复
              </span>
              <span
                v-if="item.canDelete"
                class="action"
                @click="tryDelete(outerIndex, innerIndex)"
              >
                <delete theme="filled" size="14" fill="#000000" />
                删除
              </span>
            </template>
            <a-comment
              align="right"
              v-if="ifReplyBoxShow(outerIndex, innerIndex)"
              style="width: 500px; margin-bottom: 5px"
            >
              <template #actions>
                <a-button
                  key="0"
                  type="secondary"
                  @click="commentReplyBoxUnShow()"
                >
                  取消
                </a-button>
                <a-button
                  key="1"
                  type="primary"
                  @click="
                    replyCommentReply(outerIndex, currentReply, item.userId)
                  "
                >
                  回复
                </a-button>
              </template>
              <template #content>
                <a-input
                  placeholder="请输入评论"
                  v-model:model-value="currentReply"
                />
              </template>
            </a-comment>
          </a-comment>
        </div>
      </a-comment>
    </div>
    <a-modal
      v-model:visible="deleteCommentModalVisible"
      @ok="confirmDelete"
      @cancel="handleCancel"
      :width="250"
      :top="80"
    >
      <template #title> 删除 </template>
      <div>确定要删除这条评论嘛</div>
    </a-modal>
  </div>
</template>

<style scoped>
.article-comment-container {
  display: flex;
  justify-items: flex-start;
  border-radius: 20px;
  margin-top: 20px;
  width: 1000px;
}

.article-view-container {
  width: 1000px;
  border: 2px solid #e1e1e1;
  border-radius: 20px;
  margin-top: 20px;
}
article-head {
  margin-top: 10px;
  margin-bottom: 20px;
}

.article-body {
  width: 700px;
  margin-top: 20px;
  border-radius: 12px; /* 圆角的半径，可以根据需要调整 */
}

.user-information-container {
  width: 100%;
  margin-top: 20px;
  margin-left: 35px;
  display: flex;
  height: 36px;
  align-items: center;
}

.article-view-content {
  display: flex;
  align-items: flex-start;
  margin-left: 20px;
  margin-right: 20px;
  margin-bottom: 10px;
  margin-top: 5px;
  width: 940px;
  justify-items: flex-start;
}

.article-view-title {
  margin-top: 15px;
  font-size: 16px;
  font-family: "Microsoft YaHei", "Heiti SC", "SimHei", sans-serif; /* 设置黑体字体族 */
  font-weight: bold;
  margin-left: 35px;
  display: flex;
  align-items: flex-start;
}

.article-view-bottom {
  width: 100%;
  margin-bottom: 8px;
  margin-left: 35px;
  display: flex;
  height: 36px;
  align-items: center;
}

.content ql-editor {
  max-height: 600px; /* 设置最大高度 */
  overflow-y: auto; /* 在内容超过最大高度时出现滚动条 */
  font-size: 16px;
}

.arco-layout-content content {
  text-align: left !important;
}

.action {
  display: inline-block;
  padding: 0 4px;
  color: var(--color-text-1);
  line-height: 24px;
  background: transparent;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.1s ease;
}
.action:hover {
  background: var(--color-fill-3);
}
</style>
