// router.js
import { createRouter, createWebHashHistory } from 'vue-router';
import ImageGen from './views/ImageGen.vue';
import VideoGen from './views/VideoGen.vue';
import Panorama from './views/Panorama.vue';
import Storyboard from './views/Storyboard.vue';
import MultiView from './views/MultiView.vue';
import ComfyUI from './views/ComfyUI.vue';
import Settings from './views/Settings.vue';

const routes = [
  { path: '/', redirect: '/image' },
  { path: '/image', component: ImageGen },
  { path: '/video', component: VideoGen },
  { path: '/panorama', component: Panorama },
  { path: '/storyboard', component: Storyboard },
  { path: '/multiview', component: MultiView },
  { path: '/comfyui', component: ComfyUI },
  { path: '/settings', component: Settings },
];

export default createRouter({ history: createWebHashHistory(), routes });