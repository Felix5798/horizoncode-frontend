
import SiderLayout from "@/layout/SiderLayout.vue";
import PublishProblemView from "@/views/PublishProblemView.vue";
import ManageProblemView from "@/views/ManageProblemView.vue";

export const adminRoutes= [
    {
        path: "/admin",
        name: "管理",
        component: SiderLayout,
        meta:{stop:true},
        children: [
            {
                path: 'publish/problem',
                component: PublishProblemView,
                meta: {requireLogin:true,exact:true}
            },{
                path: 'manage/problem',
                component: ManageProblemView,
                meta: {requireLogin: true}
            },{
                path: 'manage/problem/:id',
                component: PublishProblemView,
                meta: { requireLogin: true, exact: true }
            }
        ]
    }
];