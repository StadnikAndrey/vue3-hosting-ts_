<template>
  <section class="cart">
    <div class="content">
      <h1 class="cart__title">Cart</h1>
      <div class="cart__content" v-if="data != null && data?.length > 0">
        <div class="cart__items">
          <div class="cart__item" v-for="(cartItem, indexCartItem) of data" :key="cartItem.uid">
            <div class="cart__item-part">
              <div class="cart__part-data">
                <div class="cart__part-data-title">Dedicated server {{ cartItem.server.name }}</div>

                <div class="cart__part-data-item">
                  <div class="cart__part-data-name">Chassis:</div>
                  <div class="cart__part-data-value">{{ cartItem.server.description }}</div>
                </div>

                <div class="cart__part-data-item" v-if="cartItem.cpu != undefined">
                  <div class="cart__part-data-name">CPU:</div>
                  <div class="cart__part-data-value">
                    {{ cartItem.cpu.cpuInstallNumber }}x
                    {{cartItem?.cpu?.cpuCanBeInstall?.find((el) => { return el?.id == cartItem?.cpu?.partId })?.name}}
                  </div>
                </div>

                <div class="cart__part-data-item">
                  <div class="cart__part-data-name">RAM:</div>
                  <div class="cart__part-data-value">{{ cartItem?.ram?.value }}
                    {{ cartItem?.ram?.part.class_desc.params.units }}</div>
                </div>

                <div class="cart__part-data-item">
                  <div class="cart__part-data-name">DISKS:</div>
                  <div class="cart__part-data-value">
                    <p v-for="slot of cartItem?.drives?.drivesSlots" :key="slot.key" :style="{ marginBottom: '4px' }">
                      {{
                        slot.canBeInstall.find((item) => {
                          return item.id == slot.part_id;
                        })?.description
                      }}
                    </p>
                  </div>
                </div>

                <div class="cart__part-data-item"
                  v-if="cartItem.bus != undefined && cartItem.bus.slots.some((el) => el.part_id != null)">
                  <div class="cart__part-data-name">Extension board:</div>
                  <div class="cart__part-data-value">
                    <template v-for="slot of cartItem.bus.slots">
                      <div class="cart__part-ext-board" v-if="slot.part_id != null">
                        <div class="cart__part-ext-board-name">
                          {{slot.boards.find((board) => {
                            return board.id == slot.part_id;
                          })?.description}}
                        </div>
                        <template v-if="slot.selectedBusIndex">
                          <div class="cart__part-ext-board-disks"
                            v-for="driveSlot of slot.boards[slot.selectedBusIndex].driveSlots" :key="driveSlot.key">
                            <p>{{driveSlot.drives.find((drive) => {
                              return drive.id == driveSlot.part_id;
                            })?.description}}</p>
                          </div>
                        </template>
                      </div>
                    </template>
                  </div>
                </div>

                <div class="cart__part-data-item">
                  <div class="cart__part-data-name">Port:</div>
                  <div class="cart__part-data-value">{{ cartItem.server.port }}</div>
                </div>

                <div class="cart__part-data-item">
                  <div class="cart__part-data-name">Bandwidth:</div>
                  <div class="cart__part-data-value">{{ cartItem.server.traffic }}</div>
                </div>

                <div class="cart__part-data-item">
                  <div class="cart__part-data-name">Setup time:</div>
                  <div class="cart__part-data-value">{{ cartItem.server.comment }}</div>
                </div>

                <div class="cart__part-data-item">
                  <div class="cart__part-data-name">Location:</div>
                  <div class="cart__part-data-value">{{ cartItem.server.dc_name }}</div>
                </div>

                <div class="cart__part-data-item">
                  <div class="cart__part-data-name">Operation system:</div>
                  <div class="cart__part-data-value">{{ cartItem.os }}</div>
                </div>
              </div>

              <div class="cart__part-price">
                <span>${{ cartItem.totalPriceServer }}</span>
                <small :style="{ 'fontWeight': 300 }">X</small>
                <span>{{ cartItem.payForYear ? '12 months' : '1 month' }}</span>
              </div>

              <div class="cart__part-delete">
                <button type="button" @click="deleteCartItem($event, indexCartItem)">&#10006;</button>
              </div>
            </div>

            <div class="cart__item-part" v-if="cartItem.ip.qt > 0">
              <div class="cart__part-data">
                <div class="cart__part-data-title">Extra IP</div>
                <div className="cart__part-data-item">
                  <div className="cart__part-data-name">qt.:</div>
                  <div className="cart__part-data-value">{{ cartItem.ip.qt }} pcs.</div>
                </div>
              </div>
              <div class="cart__part-price">
                <p v-if="cartItem.payForYear">
                  <span>{{ cartItem.ip.qt }} </span>
                  <small :style="{ 'fontWeight': 300 }">X </small>
                  <span>${{ cartItem.ip.price12 }} </span>
                  <small :style="{ 'fontWeight': 300 }">X </small>
                  <span>12 months</span>
                </p>
                <p v-if="cartItem.payForYear == false">
                  <span>{{ cartItem.ip.qt }} </span>
                  <small :style="{ 'fontWeight': 300 }">X </small>
                  <span>${{ cartItem.ip.price }} </span>
                  <small :style="{ 'fontWeight': 300 }">X </small>
                  <span>1 month</span>
                </p>
              </div>
              <div class="cart__part-delete">
                <button type="button" @click="deleteIpCartItem($event, indexCartItem)">&#10006;</button>
              </div>
            </div>

            <div v-if="cartItem.soft.some((el) => el.checked == true)">
              <template v-for="(softItem, indexSoftItem) of cartItem.soft" :key="softItem.id">
                <div className="cart__item-part" v-if="softItem.checked == true">
                  <div className="cart__part-data">
                    <div className="cart__part-data-title">{{ softItem.name }}</div>
                  </div>
                  <div className="cart__part-price">
                    <p v-if="softItem.price == 0">free</p>
                    <div v-if="softItem.price != 0">
                      <p v-if="cartItem.payForYear">
                        <span>${{ softItem.price12m }} </span>
                        <small :style="{ 'fontWeight': 300 }">X </small>
                        <span> 12 months</span>
                      </p>
                      <p v-if="cartItem.payForYear == false">
                        <span>${{ softItem.price }} </span>
                        <small :style="{ 'fontWeight': 300 }">X </small>
                        <span> 1 month</span>
                      </p>
                    </div>
                  </div>
                  <div className="cart__part-delete">
                    <button type="button"
                      @click="deleteSoftCartItem($event, indexCartItem, indexSoftItem)">&#10006;</button>
                  </div>
                </div>
              </template>
            </div>

          </div>
        </div>
        <div class="cart__total">
          <div class="cart__total-inner">
            <div class="cart__total-price">
              <div class="cart__total-price-title">Total payable:</div>
              <div class="cart__total-price-value">${{ totalCartPrice }}</div>
            </div>
            <button class="cart__total-btn" type="button" @click="sendOrder">ORDER</button>
          </div>
        </div>
      </div>
      <div v-else>cart is empty</div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';

import { useCartStore } from '@/stores/cart.js';
const cartStore = useCartStore();

import { type TariffDedicatedCart } from '@/types/cart';

const router = useRouter();

const data = ref<TariffDedicatedCart[]>();

onMounted(() => {
  let cartLocalStor = localStorage.getItem('cart');
  if (cartLocalStor) {
    try {
      let cartData = JSON.parse(cartLocalStor);
      data.value = cartData;
    } catch (e) {
      console.log(e);
    }
  }
})

function deleteCartItem(e: Event, index: number): void {
  data.value = data?.value?.filter((el, ind) => {
    return ind != index;
  })
  localStorage.setItem('cart', JSON.stringify(data.value));
  cartStore.setNumberItemsCart();
}

function deleteIpCartItem(e: Event, index: number): void {
  if (data.value) {
    let targetCartItem = data.value[index];
    targetCartItem.ip = {
      ...targetCartItem.ip,
      qt: 0
    }
    localStorage.setItem('cart', JSON.stringify(data.value));
  }
}

function deleteSoftCartItem(e: Event, indexCartItem: number, indexSoftItem: number): void {
  if (data.value) {
    let targetCartItem = data.value[indexCartItem];
    let targetSoftItem = targetCartItem.soft[indexSoftItem];
    targetSoftItem.checked = false;
    localStorage.setItem('cart', JSON.stringify(data.value));
  }
}

let totalCartPrice = computed(() => {
  if (data.value) {
    let res = 0;
    let totalPrice = data.value?.reduce((acc, el) => {
      acc += el?.payForYear ? el?.totalPriceServer * 12 : el?.totalPriceServer;

      if (el?.ip?.qt > 0) {
        acc += el.payForYear ? el.ip.total_price12 : el.ip.total_price;
      }

      let totalPriceSoftCartItem = el?.soft != undefined && el.soft.reduce((accPriceSoft, softItem) => {
        if (softItem.checked === true) {
          accPriceSoft += el.payForYear ? softItem.price12m * 12 : softItem.price;
        }
        return accPriceSoft;
      }, 0);
      totalPriceSoftCartItem && (acc += totalPriceSoftCartItem);

      return acc;
    }, 0);

    res += totalPrice;

    return Math.round(res * 100) / 100;
  }
});

function sendOrder() {
  data.value = [];
  localStorage.removeItem('cart');
  cartStore.setNumberItemsCart();
  router.push('/sign-in');
}

</script>