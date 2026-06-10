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
        // 因為靜態網頁不能執行 Puppeteer，這裡改為模擬爬取延遲與注入預設資料
        await new Promise(r => setTimeout(r, 1500))
        
        const records = JSON.parse(localStorage.getItem('price_records') || '[]')
        const mockScrapedData = [
            { id: Date.now() + 1, date: '2000-01-01', item_name: '麥當勞蛋捲冰淇淋', price: 10 },
            { id: Date.now() + 2, date: '2014-01-01', item_name: '麥當勞蛋捲冰淇淋', price: 15 },
            { id: Date.now() + 3, date: '2016-01-01', item_name: '麥當勞蛋捲冰淇淋', price: 18 }
        ]
        
        localStorage.setItem('price_records', JSON.stringify([...records, ...mockScrapedData]))

        alert('爬取完成！(因 GitHub Pages 環境限制，此為載入預設模擬資料)')
        emit('refresh')
    } catch (error) {
        console.error(error)
        alert('發生異常')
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
