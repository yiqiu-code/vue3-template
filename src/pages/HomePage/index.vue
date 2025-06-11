<template>
  <div class="min-h-screen bg-gray-50">
    <el-button
      @click="goLoginPage"
      type="primary"
      class="!bg-black !rounded-md !h-10 !px-6 hover:!bg-gray-800"
    >
      免费使用
    </el-button>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();
const goLoginPage = () => {
  router.push("/login");
};
</script>

<style lang="scss" scoped></style>
