<template>
  <button class="scrape-btn" :disabled="isScraping" @click="startScraping">
    {{ isScraping ? '⏳ 爬取中...' : '🤖 自動爬取麥當勞最新物價' }}
  </button>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['refresh'])
const isScraping = ref(false)

const startScraping = async () => {
    isScraping.value = true
    try {
        const response = await fetch('/api/scrape-mcdonalds')
        if (response.ok) {
            alert('爬取完成！')
            emit('refresh')
        } else {
            alert('爬取失敗 (伺服器錯誤)')
        }
    } catch (error) {
        console.error(error)
        alert('網路連線異常，無法爬取')
    } finally {
        isScraping.value = false
    }
}
</script>

<style scoped>
.scrape-btn {
    background-color: #28a745;
    color: white;
    border: none;
    padding: 8px 15px;
    border-radius: 4px;
    cursor: pointer;
    font-weight: bold;
}
.scrape-btn:hover {
    background-color: #218838;
}
.scrape-btn:disabled {
    background-color: #6c757d;
    cursor: not-allowed;
}
</style>
