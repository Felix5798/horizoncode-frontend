import accessEnum from "@/access/accessEnum";

const state = {
  userInfo: {
    username: accessEnum.NOT_LOGIN,
    userRole: accessEnum.NOT_LOGIN,
    avatar: null,
  },
};

const mutations = {
  updateUserInfo(state, userInfo) {
    state.userInfo.username = userInfo.username;
    state.userInfo.userRole = userInfo.userRole;
    state.userInfo.avatar = userInfo.avatar;
  },
  updateUserAvatar(state, userAvatar) {
    state.userInfo.avatar = userAvatar;
  },
};

const getters = {
  // 获取完整的用户信息
  getUserInfo: (state) => {
    return state.userInfo;
  },
};

export default {
  namespaced: true,
  state,
  mutations,
  getters,
};
