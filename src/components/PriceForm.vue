<template>
  <form @submit.prevent="submitForm">
    <label>
      日期:
      <input type="date" v-model="date" required>
    </label>
    <label>
      商品名稱:
      <input type="text" v-model="itemName" placeholder="例：麥當勞蛋捲冰淇淋" required>
    </label>
    <label>
      價格:
      <input type="number" v-model.number="price" min="0" required>
    </label>
    <button type="submit">新增</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['refresh'])

// 響應式表單資料綁定
const date = ref('')
const itemName = ref('')
const price = ref('')

const submitForm = async () => {
    try {
        // 改用 LocalStorage 儲存，取代 fetch('/api/insert')
        const records = JSON.parse(localStorage.getItem('price_records') || '[]')
        records.push({
            id: Date.now(), // 用時間戳當作假 ID
            date: date.value, 
            item_name: itemName.value, 
            price: price.value 
        })
        localStorage.setItem('price_records', JSON.stringify(records))

        alert('新增成功')
        // 將表單歸零
        date.value = ''
        itemName.value = ''
        price.value = ''
        // 呼叫父層重抓資料
        emit('refresh')
    } catch (err) {
        alert('儲存失敗！')
    }
}
</script>

<style scoped>
form label {
    display: inline-block;
    margin-right: 15px;
}
</style>
