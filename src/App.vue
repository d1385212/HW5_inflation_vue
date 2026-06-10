<template>
  <div>
    <h1>冰淇淋物價大盤指數觀測站 🍦</h1>

    <div class="form-section">
      <h2>新增物價紀錄</h2>
      <PriceForm @refresh="fetchRecords" />
      <hr style="margin: 15px 0; border: 0; border-top: 1px solid #ccc;">
      <ScraperFeature @refresh="fetchRecords" />
    </div>

    <div class="search-section">
      <h2>歷史物價紀錄</h2>
      <label>
        輸入商品關鍵字過濾:
        <input type="text" v-model="searchKeyword" placeholder="搜尋...">
      </label>
    </div>

    <PriceTable :records="filteredRecords" @refresh="fetchRecords" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import PriceForm from './components/PriceForm.vue'
import ScraperFeature from './components/ScraperFeature.vue'
import PriceTable from './components/PriceTable.vue'

// 狀態管理
const allRecords = ref([])
const searchKeyword = ref('')

// 取得最新伺服器資料
const fetchRecords = async () => {
    try {
        // 改用 LocalStorage 取代 fetch('/api/records')
        const records = JSON.parse(localStorage.getItem('price_records') || '[]')
        allRecords.value = records
    } catch (err) {
        console.error('取得資料失敗:', err)
        alert('取得資料失敗。')
    }
}

// 防呆機制：隨時隨著搜尋關鍵字更新計算過濾後的紀錄
const filteredRecords = computed(() => {
    const keyword = searchKeyword.value.trim().toLowerCase()
    if (!keyword) return allRecords.value
    return allRecords.value.filter(record => 
        record.item_name.toLowerCase().includes(keyword)
    )
})

// 掛載後立刻打 API
onMounted(() => {
    fetchRecords()
})
</script>

<style>
/* 全域基本樣式 */
body {
    font-family: Arial, sans-serif;
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
    color: #333;
}
.form-section, .search-section {
    background-color: #f9f9f9;
    padding: 15px;
    border-radius: 5px;
    margin-bottom: 20px;
}
.search-section label {
    display: inline-block;
    margin-right: 15px;
}
input {
    padding: 5px;
    margin-left: 5px;
}
button {
    padding: 5px 15px;
    background-color: #0066cc;
    color: white;
    border: none;
    border-radius: 3px;
    cursor: pointer;
}
button:hover {
    background-color: #0055aa;
}
</style>
