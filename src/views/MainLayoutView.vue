<template>
  <header class="header">
    <div class="content">
      <div class="header__inner">
        <router-link to="/">Home</router-link>
        <nav class="header__menu">
          <router-link class="header__menu-link" exactActiveClass="header__menu-link--active" to="/about">
            About
          </router-link>

          <router-link class="header__menu-link" to="/cart">
            <span>Cart</span> <span v-if="cartStore.numberItemsCart > 0">({{ cartStore.numberItemsCart }})</span>
          </router-link>
        </nav>
      </div>
    </div>
  </header>
  <main class="main">
    <RouterView />
  </main>
</template>

<script setup lang="ts">
import { useCartStore } from '@/stores/cart.js';
const cartStore = useCartStore();
</script>