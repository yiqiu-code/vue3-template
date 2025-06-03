<template>
  <div class="base-menu">
    <el-menu
      :default-active="activeIndex"
      class="el-menu-vertical"
      background-color="#f9fafb"
      text-color="#374151"
      active-text-color="#3b82f6"
      @select="handleSelect"
    >
      <el-menu-item
        v-for="item in menuItems"
        :key="item.index"
        :index="item.index"
        class="menu-item"
      >
        <el-icon class="mr-2">
          <component :is="item.icon" />
        </el-icon>
        <span>{{ item.title }}</span>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  House,
} from '@element-plus/icons-vue'
import {useRouter,useRoute} from 'vue-router'
const router = useRouter()
const route = useRoute()
// 菜单项数据 - 针对表单设计后台系统
const menuItems = ref([
  {
    index: '1',
    title: '模版',
    icon: House,
    path: '/template',
    description: '模版介绍'
  }
])

// 当前激活的菜单项
const activeIndex = computed(() => {
  // 获取当前路由的子路径部分
  let currentPath = route.path
  
  if (currentPath === '/') {
    currentPath = '/template'
  } 
  return menuItems.value.find(item => item.path === currentPath)?.index
})

// 菜单选择处理
const handleSelect = (index: string) => {
  const selectedItem = menuItems.value.find(item => item.index === index)
  if (selectedItem) {
    console.log('选中菜单:', selectedItem.title, selectedItem.path)
    // 这里可以添加路由跳转逻辑
    router.push(selectedItem.path)
  }
}
</script>

<style lang="scss" scoped>
.base-menu {
  width: 100%;
  height: 100%;
}

.el-menu-vertical {
  border-right: none;
  height: 100%;
}

.menu-item {
  margin: 4px 8px;
  border-radius: 8px;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #e5e7eb !important;
  }
  
  &.is-active {
    background-color: #dbeafe !important;
    color: #3b82f6 !important;
    
    .el-icon {
      color: #3b82f6;
    }
  }
}

:deep(.el-menu-item) {
  height: 48px;
  line-height: 48px;
  
  &:hover {
    background-color: #e5e7eb;
  }
  
  &.is-active {
    background-color: #dbeafe;
    color: #3b82f6;
    
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 3px;
      height: 20px;
      background-color: #3b82f6;
      border-radius: 0 2px 2px 0;
    }
  }
}

:deep(.el-icon) {
  margin-right: 8px;
  font-size: 16px;
}
</style>