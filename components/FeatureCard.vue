<template>
  <div class="feature-card">
    <div class="feature-icon">{{ icon }}</div>
    <h3 class="feature-title">{{ title }}</h3>
    <p class="feature-description"><slot /></p>
  </div>
</template>

<script setup>
// 定义组件的props
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    default: '✨'
  }
})
</script>

<style scoped>
.feature-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  width: 300px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #4fc08d;
}

.feature-title {
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: #333;
}

.feature-description {
  font-size: 1rem;
  color: #666;
  line-height: 1.5;
}

/* 响应式适配 */
@media (max-width: 768px) {
  .feature-card {
    width: 100%;
    max-width: 300px;
  }
}
</style>