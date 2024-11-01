<template>
  <div id="globalHeader" class="menu">
    <div class="global-header-container">
      <div class="router">
        <div class="title-bar">
          <!--          <img class="logo" src="../assets/leetcodelogo.jpg" />-->
        </div>
        <a-menu
          mode="horizontal"
          :selected-keys="selectedKeys"
          @menu-item-click="doMenuClick"
          :show-collapse-button="true"
        >
          <a-menu-item v-for="item in visibleRoutes" :key="item.path">
            {{ item.name }}
          </a-menu-item>
        </a-menu>
      </div>
      <div
        style="
          display: flex;
          align-items: center;
          margin-left: auto;
          margin-right: 50px;
        "
      >
        <div class="search">
          <a-space direction="vertical" size="large">
            <a-input-search
              :style="{ width: '200px' }"
              placeholder="Please enter something"
              @change="search"
            />
          </a-space>
        </div>
        <div class="avatar" v-if="ifLogin">
          <a-space size="large">
            <a-dropdown
              @select="handleSelect"
              :popup-max-height="false"
              :trigger="'hover'"
            >
              <a-avatar :image-url="getUserAvatar"> </a-avatar>

              <template #content>
                <div class="user-card">
                  <div class="avatar-nickname">
                    <a-avatar
                      class="user-card-avatar"
                      :image-url="getUserAvatar"
                    >
                    </a-avatar>
                    <div
                      style="
                         {
                          font-size: 30px;
                          margin-left: 2px;
                          color: #616161;
                        }
                      "
                    >
                      {{ store.state.user.userInfo.username }}
                    </div>
                  </div>
                  <div class="function-container">
                    <div class="function-container-row">
                      <div class="box left-box">
                        <div class="box-container" @click="gotoMyArticle">
                          <div class="box-icon">
                            <notes
                              theme="multi-color"
                              size="32"
                              :fill="[
                                '#9b9b9b',
                                '#9b9b9b',
                                '#f5a623',
                                '#f8e71c',
                              ]"
                            />
                          </div>
                          <div style="font-size: 12px; color: #616161">
                            我的文章
                          </div>
                        </div>
                      </div>
                      <div class="box center-box">
                        <div class="box-container">
                          <div class="box-icon">
                            <folder-focus
                              theme="multi-color"
                              size="32"
                              :fill="[
                                '#9b9b9b',
                                '#9b9b9b',
                                '#f8e71c',
                                '#f8e71c',
                              ]"
                            />
                          </div>
                          <div style="font-size: 12px; color: #616161">
                            收藏夹
                          </div>
                        </div>
                      </div>
                      <div class="box right-box">
                        <div class="box-container" @click="gotoMyProblem">
                          <div class="box-icon">
                            <notes
                              theme="multi-color"
                              size="32"
                              :fill="[
                                '#9b9b9b',
                                '#9b9b9b',
                                '#50e3c2',
                                '#f8e71c',
                              ]"
                            />
                          </div>
                          <div style="font-size: 12px; color: #616161">
                            我的题目
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="function-container">
                    <div class="function-container-row">
                      <div class="box left-box">
                        <div class="box-container">
                          <div class="box-icon">
                            <tips
                              theme="multi-color"
                              size="24"
                              :fill="[
                                '#9b9b9b',
                                '#9b9b9b',
                                '#f8e71c',
                                '#f8e71c',
                              ]"
                            />
                          </div>
                          <div style="font-size: 12px; color: #616161">
                            我的题解
                          </div>
                        </div>
                      </div>
                      <div class="box center-box">
                        <div class="box-container" @click="gotoProblemAnalyse">
                          <div class="box-icon">
                            <chart-pie
                              theme="multi-color"
                              size="24"
                              :fill="[
                                '#9b9b9b',
                                '#b8e986',
                                '#f8e71c',
                                '#f8e71c',
                              ]"
                            />
                          </div>
                          <div style="font-size: 12px; color: #616161">
                            做题分析
                          </div>
                        </div>
                      </div>
                      <div class="box right-box">
                        <div class="box-container" @click="gotoProblemRecord">
                          <div class="box-icon">
                            <file-code
                              theme="multi-color"
                              size="24"
                              :fill="[
                                '#9b9b9b',
                                '#9b9b9b',
                                '#f8e71c',
                                '#f8e71c',
                              ]"
                            />
                          </div>
                          <div style="font-size: 12px; color: #616161">
                            我的提交
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="user-menu">
                    <div class="user-menu-item">
                      <icon-user :size="20" />
                      <div
                        style="
                           {
                            font-size: 18px;
                            margin-left: 15px;
                            color: #616161;
                          }
                        "
                      >
                        个人中心
                      </div>
                    </div>
                    <div class="user-menu-item" @click="gotoUserProfile">
                      <icon-settings :size="20" />
                      <div
                        style="
                           {
                            font-size: 18px;
                            margin-left: 15px;
                            color: #616161;
                          }
                        "
                      >
                        账号设置
                      </div>
                    </div>
                    <div class="user-menu-item" @click="logout">
                      <icon-export :size="20" />
                      <div
                        style="
                           {
                            font-size: 18px;
                            margin-left: 15px;
                            color: #616161;
                          }
                        "
                      >
                        退出登录
                      </div>
                    </div>
                  </div>
                </div>
                <!--              <a-doption>个人主页</a-doption>-->
                <!--              <a-doption>账户中心</a-doption>-->
                <!--              <a-doption @click="logout">退出登录</a-doption>-->
              </template>
            </a-dropdown>
          </a-space>
        </div>
        <div class="message" v-if="ifLogin">
          <div>
            <a-space :size="60">
              <a-dropdown @select="handleSelect" :trigger="'hover'">
                <a-badge :count="5" :dot-style="{ fontSize: '10px' }">
                  <IconNotification
                    :style="{
                      color: '#303030',
                      fontSize: '24px',
                      verticalAlign: '-3px',
                    }"
                  />
                </a-badge>
                <template #content>
                  <a-doption>系统通知</a-doption>
                  <a-doption>赞和收藏</a-doption>
                  <a-doption>评论和@</a-doption>
                  <a-doption>新增关注</a-doption>
                  <a-doption>我的私信</a-doption>
                </template>
              </a-dropdown>
            </a-space>
          </div>
          <div class="icontext">消息</div>
        </div>
        <div class="usercenter" v-if="ifLogin">
          <a-space size="large">
            <icon-bulb :style="{ width: '24px', height: '24px' }" />
          </a-space>
          <div class="icontext">创作中心</div>
        </div>
        <div class="submit" v-if="ifLogin">
          <a-space>
            <a-dropdown @select="publishHandleSelect" :trigger="'hover'">
              <a-button type="primary" shape="round"
                >发布
                <icon-down />
              </a-button>
              <template #content>
                <a-doption>写文章</a-doption>
                <a-doption>发布题目</a-doption>
              </template>
            </a-dropdown>
          </a-space>
        </div>
        <div class="login-button">
          <a-button type="primary" shape="round" v-if="!ifLogin" @click="login"
            >登录/注册
          </a-button>
        </div>
      </div>
    </div>
  </div>
  <a-modal
    :visible="modalVisible"
    @ok="handleOk"
    @cancel="handleCancel"
    :footer="false"
    unmountOnClose
    width="auto"
    :escToClose="true"
    :closable="true"
  >
    <template #title></template>
    <div class="login-body">
      <a-menu
        mode="horizontal"
        :default-selected-keys="['1']"
        style="font-size: 14px; width: 470px"
        :collapsed-width="false"
      >
        <a-menu-item key="1" @click="loginSelect">账号登录</a-menu-item>
        <a-menu-item key="2" @click="registerSelect">账号注册</a-menu-item>
        <a-menu-item key="3">手机登录/注册</a-menu-item>
      </a-menu>
      <a-form ref="formRef" @submit="handleSubmit" v-if="ifLoginForm">
        <a-form-item
          label="账号:"
          style="margin-top: 20px"
          validate-trigger="input"
          required
        >
          <a-input
            v-model="loginForm.username"
            placeholder="请输入账号"
            style="width: 320px"
            :error="false"
            allow-clear
          />
        </a-form-item>
        <a-form-item
          label="密码:"
          style="margin-top: 16px"
          validate-trigger="input"
          required
        >
          <a-input-password
            style="width: 320px"
            v-model="loginForm.password"
            placeholder="请输入密码"
            :error="false"
          />
        </a-form-item>
        <div
          style="
            margin-top: 2px;
            margin-left: 36px;
            font-size: 14px;
            color: red;
          "
        >
          {{ errorInformation }}
        </div>
      </a-form>
      <a-form
        ref="formRef"
        :rules="rules"
        :model="form"
        @submit="handleSubmit"
        v-if="!ifLoginForm"
      >
        <a-form @submit="handleSubmit">
          <a-form-item label="账号:" style="margin-top: 20px" required>
            <a-input
              v-model="registerForm.username"
              placeholder="请输入账号"
              style="width: 320px"
              :error="false"
            />
          </a-form-item>
          <a-form-item label="密码:" style="margin-top: 16px" required>
            <a-input-password
              style="width: 320px"
              v-model="registerForm.password"
              placeholder="请输入密码"
              :error="false"
            />
          </a-form-item>
          <a-form-item label="确认密码:" style="margin-top: 16px" required>
            <a-input-password
              style="width: 320px"
              v-model="registerForm.password2"
              :error="false"
              placeholder="请再次输入密码"
            />
          </a-form-item>
        </a-form>
      </a-form>
      <a-button
        type="primary"
        size="large"
        shape="round"
        style="margin-top: 20px"
        @click="handleSubmit(loginOrRegister)"
      >
        {{ loginOrRegister }}
      </a-button>
    </div>
  </a-modal>
</template>
<script setup>
import { mainRoutes } from "@/router/mainRoutes.js";
import { IconUser } from "@arco-design/web-vue/es/icon";
import { IconNotification } from "@arco-design/web-vue/es/icon";
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";
import checkAccess from "@/access/checkAccess.js";
import accessEnum from "@/access/accessEnum.js";
import checkLogin from "@/access/checkLogin.js";
import { FolderFocus } from "@icon-park/vue-next";
import { Notes } from "@icon-park/vue-next";
import { FileCode } from "@icon-park/vue-next";
import { Tips } from "@icon-park/vue-next";
import { ChartPie } from "@icon-park/vue-next";
//import { UserLoginService } from "../../generated";
import { Message } from "@arco-design/web-vue";
import { removeToken, setToken } from "@/request/token";
import { getUserInfo } from "@/api/UserInfoApi";
import { postUserLogin } from "@/api/UserLoginApi";
import { userRegisterApi } from "@/api/UserReigsterApi";

const search = (value) => {
  console.log("value", value);
  if (value != null && value !== "") {
    window.location.href = `/search/${value}`;
  } else {
    window.location.href = `/`;
  }
};

const selectedKeys = ref(["/"]);
const router = useRouter();
const store = useStore();
const getUserInfoFunc = () => {
  getUserInfo().then((res) => {
    if (res.data.code === 200) {
      showUserInfo(res.data.data);
    } else {
    }
  });
};
getUserInfoFunc();

// 计算属性
const getUserAvatar = computed(() => {
  return store.state.user.userInfo.avatar; // 从store中获取用户头像URL
});

/**
 * 登陆注册对话框是否可见
 */
const modalVisible = ref(false); //登录注册对话框

/**
 * 登录信息提交表单
 */
const loginForm = ref({
  username: "",
  password: "",
});

/**
 * 注册信息提交表单
 */
const registerForm = ref({
  username: "",
  password: "",
  password2: "",
});

/**
 * 是否此时页面显示登录表单
 */
const ifLoginForm = ref(true);

/**
 * 头部主菜单点击导航选项导航到相应页面
 * @param key
 */
const doMenuClick = (key) => {
  selectedKeys.value = [key];
  router.push({
    path: key,
  });
};

/**
 * 目前页面显示的是登录还是注册
 */
const loginOrRegister = ref("登录");

/**
 * 用户登录错误信息
 * 用户名不存在
 * 密码错误
 * 手机号不存在
 * 验证码错误
 */
const errorInformation = ref("");

/**
 * 跳转页面
 */
router.afterEach((to, from, failure) => {
  selectedKeys.value = [to.path];
});
const handleSelect = (v) => {};

/**
 * 根据userRole决定哪些路由选项可见
 */
const visibleRoutes = mainRoutes;

/**
 * 退出登录
 */
const logout = () => {
  const userInfo = { username: "未登录", userRole: accessEnum.NOT_LOGIN };
  store.commit("user/updateUserInfo", userInfo);
  removeToken();

  // store.state.user.loginUser.userRole = accessEnum.NOT_LOGIN;
};

/**
 * 登录
 */
const login = () => {
  modalVisible.value = true;
  ifLoginForm.value = true;
  loginOrRegister.value = "登录";
  errorInformation.value = "";
};

/**
 * 实时判断是否登录
 * @type {ComputedRef<boolean>}
 */
const ifLogin = computed(() => {
  var userRole = "";
  if (store.state.user.userInfo.userRole != null) {
    userRole = store.state.user.userInfo.userRole;
  }
  if (userRole === "") {
    return false;
  }
  if (userRole === accessEnum.NOT_LOGIN) {
    return false;
  }

  return true;
});

/**
 * 登录注册modal的关闭按钮
 */
const handleCancel = () => {
  modalVisible.value = false;
  errorInformation.value = "";
  ifLoginForm.value = true;
  loginOrRegister.value = "登录";
}; //登录注册对话框×按钮

/**
 * 选择登录(页面显示登录提交表单)
 */
const loginSelect = () => {
  errorInformation.value = "";
  ifLoginForm.value = true;
  loginOrRegister.value = "登录";
};

/**
 * 选择注册(页面显示注册提交表单)
 */
const registerSelect = () => {
  ifLoginForm.value = false;
  loginOrRegister.value = "注册";
  errorInformation.value = "";
};
console.log(checkLogin());

/**
 * 登录/注册统一提交函数
 */
const handleSubmit = async (loginOrRegister) => {
  errorInformation.value = "";
  if (loginOrRegister === "登录") {
    const res = await postUserLogin(loginForm.value);
    if (res.data.data == null) {
      errorInformation.value = res.data.errorMessage;
      return;
    }
    setToken(res.data.data.token);
    getUserInfoFunc();
    Message.success("登录成功");
    handleCancel();
    return;
  }
  if (loginOrRegister === "注册") {
    userRegisterApi(loginForm.value)
      .then((res) => {
        if (res.data.code === 200) {
          Message.success("注册成功");
        } else {
          Message.error("注册失败");
        }
      })
      .catch((err) => {
        Message.error("注册失败");
      });
  }
};

const showUserInfo = (userInfo) => {
  store.commit("user/updateUserInfo", userInfo);
};

const gotoMyArticle = () => {
  router.push("/admin/manage/article");
};

const gotoMyProblem = () => {
  router.push("/admin/manage/problem");
};

const gotoProblemAnalyse = () => {
  router.push("/admin/problem/analyse");
};

const gotoProblemRecord = () => {
  router.push("/admin/problem/record");
};

const gotoUserProfile = () => {
  router.push("/admin/user/profile");
};

/**
 * 下面有关的函数全部是跳转页面函数
 */

const publishHandleSelect = (v) => {
  if (v === "发布题目") {
    router.push({
      path: "/admin/publish/problem",
    });
  } else if (v === "写文章") {
    router.push({
      path: "/admin/publish/article",
    });
  }
};
</script>
<style scoped>
.logo {
  height: 60px;
  width: 100px;
}

.title-bar {
  display: flex;
}

@media screen and (max-width: 1100px) {
  .menu {
    width: 100vw;
    margin-left: 15px !important;
    display: flex !important;
    justify-content: flex-start !important;
    align-items: flex-start !important;
    align-items: flex-end !important;
  }

  .global-header-container {
    margin-left: 0px;
    display: flex !important;
    justify-content: flex-start !important;
    align-items: center;
  }

  .router {
    width: 3000px;
  }

  .avatar {
  }
}

.menu {
  width: 100%;
  background: white;
}

.global-header-container {
  display: flex;
  align-items: center;
  background: white;
}

.menu .router {
  padding-right: 0;
  margin-left: 100px;
  width: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.menu .search {
}

.menu .avatar {
  margin-left: 70px;
}

.menu .login-button {
  margin-left: 70px;
}

.menu .message {
  margin-left: 30px;
  justify-content: center;
}

.menu .usercenter {
  margin-left: 26px;
  display: flex;
  flex-direction: column;
  justify-content: center; /* 垂直居中文本和图标 */
  align-items: center;
  width: 55px;
}

.menu .submit {
  margin-left: 20px;
}

.menu .icontext {
  font-size: 12px; /* 字体大小，可以根据需要调整 */
  text-align: center; /* 文本居中 */
}

.user-card {
  background: white;
  padding-left: 15px;
  padding-right: 15px;
}

.user-card .avatar-nickname {
  width: 260px;
  height: 80px;
  display: flex;
  align-items: center; /* 垂直居中 */
}

.user-card .user-card-avatar {
  height: 52px;
  width: 52px;
  margin-left: 10px;
  margin-right: 14px;
}

.function-container {
}

.function-container-row {
  height: 90px;
  display: flex;
  justify-content: space-between; /* 左中右布局 */
  align-items: center; /* 垂直居中 */
  padding-left: 4px;
  padding-right: 4px;
}

.user-menu {
  padding-top: 5px;
}

.user-menu-item {
  height: 36px;
  display: flex;
  align-items: center; /* 垂直居中 */
  padding-left: 12px;
  border-radius: 4px;
}

.user-menu-item:hover {
  background: #f4f4f4;
}

.box {
  width: 75px;
  height: 75px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f4f4f4; /* 背景颜色 */
  border-radius: 8px; /* 圆角 */
  transition: background-color 0.3s ease; /* 添加过渡效果 */
}

.box:hover {
  background-color: #e1e1e1; /* 鼠标滑过时的背景颜色 */
}

.box-container {
  display: flex;
  flex-direction: column; /* 垂直布局 */
  align-items: center; /* 水平居中 */
}

.box-icon {
  margin-bottom: 6px;
}

.login-body {
  margin-top: -20px;
  width: 440px;
  display: flex;
  flex-direction: column; /* 纵向布局 */
  align-items: center;
  justify-items: center;
  align-content: center;
}
</style>
