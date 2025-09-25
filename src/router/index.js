import { createWebHistory, createRouter } from "vue-router";
import HomePage from "@/views/HomePage.vue";
import ContactPage from "@/views/ContactPage.vue";
import MyProjects from "@/views/MyProjects.vue";

const routes = [
    {
        path:"/",
        name:"home",
        component:HomePage
    },
    {
        path:"/contact",
        name:"contact",
        component:ContactPage
    },
    {
        path:"/myprojects",
        name:"myprojects",
        component:MyProjects
    }
]

const router = createRouter({
    history:createWebHistory(),
    routes,
});

export default router;