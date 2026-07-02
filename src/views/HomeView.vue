<template>
  <section class="dedicated">
    <div class="content" v-if="done == true && servers?.length > 0">
      <h1 class="dedicated__title">Dedicated Servers Pricing</h1>
      <div class="dedicated__list">
        <div class="dedicated__item" v-for="(server, index) of servers" :key="server.id + '-' + index">
          <div class="dedicated__item-base">
            <div class="dedicated__item-price">
              <p class="dedicated__item-price-year">{{ server.currency_symbol }}{{ server.price12m }} yearly</p>
              <p class="dedicated__item-price-month">{{ server.currency_symbol }}{{ server.price }} monthly</p>
            </div>
            <div class="dedicated__item-info">
              <ul>
                <li class="dedicated__item-info-li">
                  <span class="dedicated__item-info-name"></span>
                  <span class="dedicated__item-info-value dedicated__item-name">{{ server.name }}</span>
                </li>
                <li class="dedicated__item-info-li">
                  <span class="dedicated__item-info-name">CPU</span>
                  <span class="dedicated__item-info-value">{{ server.CPU }}, {{ server.description }}</span>
                </li>
                <li class="dedicated__item-info-li">
                  <span class="dedicated__item-info-name">RAM</span>
                  <span class="dedicated__item-info-value">{{ server.RAM }}</span>
                </li>
                <li class="dedicated__item-info-li">
                  <span class="dedicated__item-info-name">Disk Drive</span>
                  <span class="dedicated__item-info-value">{{ server.HDD }}</span>
                </li>
              </ul>
            </div>
          </div>
          <div class="dedicated__item-cta">
            <router-link class="dedicated__item-link" :to="`d/${server.id}`">Get Started</router-link>
          </div>
        </div>
      </div>
    </div>
    <div class="content" v-if="done == false">...loading</div>
    <Error :msg="errorMsg" v-if="errorMsg != ''" />
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { apiDedicated } from '@/api/index.ts';

import Error from './../components/Error.vue';

import { type ServerGenerated } from "@/types/dedicated-generated.ts";

const servers = ref<Array<ServerGenerated>>([]);
const done = ref<boolean>(false);
const errorMsg = ref<string>('');

onMounted(async () => {
  let serversList: ServerGenerated[] | undefined = await apiDedicated.getDedicatedList().catch((e) => {
    errorMsg.value = e.message;
  });
  if (serversList != undefined) {
    servers.value = serversList;
  }
  done.value = true;
})
</script>