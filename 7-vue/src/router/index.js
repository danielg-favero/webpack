import { createRouter, createMemoryHistory } from 'vue-router'

import Home from '../views/Home.vue'
import About from '../views/About.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/about',
        name: 'About',
        component: About
    }
]

const route = createRouter({
    history: createMemoryHistory(),
    routes,
})

export default route