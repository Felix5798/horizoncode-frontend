import router from "@/router/index.js";
import store from "@/store/index.js";
router.beforeEach((to,from,next)=>{
  if(to.meta?.access==='canAdmin'){

    // const userRole:String = store.state.user?.loginUser?.userRole as String;
    //
    // if(userRole!=='admin'){
    //   next('/interview');
    //   return;
    // }
    // next();
  }
  next();
});