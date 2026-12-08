import { createApp } from 'vue'
import App from '@docs/App.vue'
import { applyCustomColors } from '@docs/config/colors'
import { router } from '@docs/router'
import '@docs/styles.css'

applyCustomColors()

createApp(App).use(router).mount('#app')
