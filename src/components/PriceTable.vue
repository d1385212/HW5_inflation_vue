<template>
  <div>
    <table>
      <thead>
        <tr>
          <th>日期 (Date)</th>
          <th>商品名稱 (Item Name)</th>
          <th>價格 (Price)</th>
          <th>趨勢 (Trend)</th>
          <th>操作 (Action)</th>
        </tr>
      </thead>
      <tbody v-if="!records || records.length === 0">
        <tr><td colspan="5" style="text-align: center;">查無資料</td></tr>
      </tbody>
      <tbody v-else>
        <!-- 跑迴圈渲染運算後的紀錄陣列 -->
        <tr v-for="record in computedTableData" :key="record.id">
          <td>{{ record.date }}</td>
          <td>{{ record.item_name }}</td>
          <td>{{ record.price }}</td>
          <td>
            <span v-if="record.trendDiff > 0" class="trend-up">
              ↑ 漲價 {{ record.trendDiff }} 元
            </span>
          </td>
          <td style="text-align: center;">
            <button class="delete-btn" @click="deleteRecord(record.id)">刪除</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- 整體漲幅分析與統計 -->
    <div v-if="records && records.length > 0" class="summary-section">
      <h2>歷史漲幅統計</h2>
      <ul style="margin: 0; padding-left: 20px;">
        <li v-for="(data, item) in historyTracker" :key="item">
          <template v-if="data.newestPrice - data.oldestPrice > 0">
            <strong>{{ item }}</strong>：從歷史最早 {{ data.oldestPrice }} 元漲到最新 {{ data.newestPrice }} 元，共漲了 <strong>{{ data.newestPrice - data.oldestPrice }} 元</strong> 
            (<span class="trend-up">漲幅 {{ (((data.newestPrice - data.oldestPrice) / data.oldestPrice) * 100).toFixed(2) }}%</span>)
          </template>
          <template v-else-if="data.newestPrice - data.oldestPrice < 0">
            <strong>{{ item }}</strong>：從歷史最早 {{ data.oldestPrice }} 元跌到最新 {{ data.newestPrice }} 元，共跌了 <strong>{{ Math.abs(data.newestPrice - data.oldestPrice) }} 元</strong> 
            (跌幅 {{ ((Math.abs(data.newestPrice - data.oldestPrice) / data.oldestPrice) * 100).toFixed(2) }}%)
          </template>
          <template v-else>
            <strong>{{ item }}</strong>：最新價格 {{ data.newestPrice }} 元 (未有漲跌)
          </template>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  records: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['refresh'])

// 將傳入資料排序並計算「與上一次相差多少漲價」的趨勢
const computedTableData = computed(() => {
    if (!props.records || props.records.length === 0) return []
    
    // 由舊排到新以準確比對價格
    const sortedData = [...props.records].sort((a, b) => new Date(a.date) - new Date(b.date))
    const priceTracker = {}
    
    return sortedData.map(record => {
        let diff = 0;
        if (priceTracker[record.item_name] !== undefined) {
            const previousPrice = priceTracker[record.item_name];
            if (record.price > previousPrice) {
                diff = record.price - previousPrice;
            }
        }
        priceTracker[record.item_name] = record.price;
        
        return { ...record, trendDiff: diff }
    })
})

// 統計同一項目的「最早」與「最新」價格，做成結算用物件
const historyTracker = computed(() => {
    if (!props.records || props.records.length === 0) return {}
    
    const sortedData = [...props.records].sort((a, b) => new Date(a.date) - new Date(b.date))
    const tracker = {}
    
    sortedData.forEach(record => {
        if (!tracker[record.item_name]) {
            tracker[record.item_name] = { oldestPrice: record.price, newestPrice: record.price }
        } else {
            tracker[record.item_name].newestPrice = record.price
        }
    })
    return tracker
})

const deleteRecord = async (id) => {
    if (!confirm('確定要刪除這筆紀錄嗎？')) return
    try {
        // 改用 LocalStorage 刪除，取代 fetch DELETE
        const records = JSON.parse(localStorage.getItem('price_records') || '[]')
        const updated = records.filter(r => r.id !== id)
        localStorage.setItem('price_records', JSON.stringify(updated))
        
        alert('已成功刪除該筆紀錄')
        emit('refresh')
    } catch (error) {
         alert('刪除時發生錯誤')
    }
}
</script>

<style scoped>
table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 10px;
}
th, td {
    border: 1px solid #ddd;
    padding: 10px;
    text-align: left;
}
th {
    background-color: #f2f2f2;
}
.trend-up {
    color: red;
    font-weight: bold;
}
.delete-btn {
    background-color: #ff4d4f;
    color: white;
    border: none;
    padding: 5px 10px;
    border-radius: 4px;
    cursor: pointer;
}
.delete-btn:hover {
    background-color: #ff7875;
}
.summary-section {
    margin-top: 20px;
    background-color: #fff3cd;
    padding: 15px;
    border-radius: 5px;
    border: 1px solid #ffeeba;
}
</style>
