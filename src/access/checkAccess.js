import AccessEnum from "@/access/accessEnum.js";
import store from "@/store/index.js";
const checkAccess=(loginUser,needAccess)=>{
  const loginUserAccess=loginUser?.userRole??AccessEnum.NOT_LOGIN;
  if(needAccess === AccessEnum.NOT_LOGIN){
    return true;
  }
  if(needAccess === AccessEnum.USER){
    if(loginUserAccess===AccessEnum.NOT_LOGIN){
      return false;
    }
  }
  if(needAccess === AccessEnum.ADMIN){
    if(loginUserAccess===AccessEnum.NOT_LOGIN){
      return false;
    }
    if(loginUserAccess!==AccessEnum.ADMIN){
      console.log("不是admin");
      return false;
    }
  }
  return true;
}
export default checkAccess;
