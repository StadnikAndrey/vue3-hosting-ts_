import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', () => {
  const numberItemsCart = ref(0);

  const getNumberItemsCart = computed(() => numberItemsCart.value);

  function setNumberItemsCart() {
    let cart = localStorage.getItem('cart');
    let res = 0;
    if (cart != null) {
      res = JSON.parse(cart).length;
    }
    numberItemsCart.value = res;
  }
  setNumberItemsCart()

  return { numberItemsCart, getNumberItemsCart, setNumberItemsCart }
})
