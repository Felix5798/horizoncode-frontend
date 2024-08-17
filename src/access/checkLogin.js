import { Store, useStore } from "vuex";
import accessEnum from "@/access/accessEnum.js";
const store=useStore();

const checkLogin = () => {

  // var userRole="";
  // if(store.state.user.loginUser.userRole!=null){
  //   userRole=store.state.user.loginUser.userRole;
  // }
  // if(userRole===""){
  //   return false;
  // }
  // if (userRole === accessEnum.NOT_LOGIN) {
  //   return false;
  // }
  //
  // return true;
};

export default checkLogin;
