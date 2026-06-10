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
        const response = await fetch('/api/insert', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                date: date.value, 
                item_name: itemName.value, 
                price: price.value 
            })
        })

        const message = await response.text()
        
        if (response.ok) {
            alert(message)
            // 將表單歸零
            date.value = ''
            itemName.value = ''
            price.value = ''
            // 呼叫父層重抓資料
            emit('refresh')
        } else {
            alert(`新增失敗: ${message}`)
        }
    } catch (err) {
        alert('伺服器連線錯誤！')
    }
}
</script>

<style scoped>
form label {
    display: inline-block;
    margin-right: 15px;
}
</style>
