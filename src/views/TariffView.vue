<template>
  <section class="dedicated-tariff">
    <div class="content" v-if="data != null">
      <h1 class="dedicated-tariff__title">
        Dedicated data Configuration: <span>{{ data.server.name }} ({{ data.server.dc_name }})</span>
      </h1>
      <div class="dedicated-tariff__content">
        <div class="dedicated-tariff__data">

          <div class="dedicated-tariff__data-item">
            <div class="dedicated-tariff__data-name">
              Chassis:
            </div>
            <div class="dedicated-tariff__data-value">
              <span>{{ data.server.CPU }}, {{ data.server.description }}</span>
              <span class="dedicated-tariff__old-price" v-if="payForYear">
                ({{ data.server.currency_symbol }}{{ totalPriceChassis.month }} / month)
              </span>
              <span>({{ data.server.currency_symbol }}{{ totalPriceChassis.total }} / month)</span>
            </div>
          </div>

          <div class="dedicated-tariff__data-item" v-if="data.cpu != undefined">
            <div class="dedicated-tariff__data-name">
              CPU:
            </div>
            <div class="dedicated-tariff__data-value">
              <select v-model="data.cpu.partId">
                <option :value="cpu.id" v-for="cpu of data.cpu.cpuCanBeInstall" :key="cpu.id">{{
                  cpu.class_desc.params.model }}</option>
              </select>
              <p>number of CPUs</p>
              <p>X{{ data.cpu.cpuInstallNumber }}</p>
              <input type="range" :min="data.cpu.cpuMinNumber" :max="data.cpu.cpuMaxNumber"
                v-model.number="data.cpu.cpuInstallNumber" step="1">
              <p class="dedicated-tariff__old-price" v-if="payForYear">
                ({{ data.server.currency_symbol }}{{ totalPriceCPU.month }} / month)</p>
              <p>({{ data.server.currency_symbol }}{{ totalPriceCPU.total }} / month)</p>
            </div>
          </div>

          <div class="dedicated-tariff__data-item" v-if="data.ram">
            <div class="dedicated-tariff__data-name">
              RAM:
            </div>
            <div class="dedicated-tariff__data-value">
              <p>{{ data?.ram?.value }}{{ data?.ram?.part.class_desc.params.units }}</p>
              <input type="range" :min="data.ram.min" :max="data.ram.max" v-model.number="data.ram.value"
                :step="data.ram.min">

              <p class="dedicated-tariff__old-price" v-if="payForYear">
                ({{ data.server.currency_symbol }}{{ totalPriceRam.month }} / month)
              </p>
              <p>({{ data.server.currency_symbol }}{{ totalPriceRam.total }} / month)</p>
            </div>
          </div>

          <div class="dedicated-tariff__data-item">
            <div class="dedicated-tariff__data-name">
              DISKS:
            </div>
            <div class="dedicated-tariff__data-value">
              <div class="dedicated-tariff__disk-wrap" v-for="(slot, index) of data?.drives?.drivesSlots"
                :key="slot.key">
                <p>{{ slot.type == 'M.2' ? 'NVMe' : slot.type }}:</p>
                <select v-model.number="slot.part_id" @change="setDrives($event, index, slot.type)">
                  <option :value="null">-</option>
                  <template v-for="item of slot.canBeInstall" :key="item.id">
                    <option :value="item.id" v-if="item.available">{{ item.description }}</option>
                  </template>
                </select>
                <div v-if="slot.total_price > 0">
                  <p :class="payForYear ? 'dedicated-tariff__old-price' : ''">
                    ({{ data.server.currency_symbol }}{{ slot.total_price }} / month)
                  </p>
                  <p v-if="payForYear">{{ data.server.currency_symbol }}{{ slot.total_price12 }} / month </p>
                </div>
              </div>
            </div>
          </div>

          <div class="dedicated-tariff__data-item" v-if="data?.bus?.slots != undefined">
            <div class="dedicated-tariff__data-name">
              Extension board:
            </div>
            <div class="dedicated-tariff__data-value">
              <div class="dedicated-tariff__ext-board" v-for="(slot, indexBusSlot) of data.bus.slots">
                <select v-model.number="slot.part_id" @change="setBus($event, indexBusSlot)">
                  <option :value="null">-</option>
                  <option :value="board.id" v-for="board of slot.boards" :key="board.id">{{ board.description }}
                  </option>
                </select>
                <div v-if="slot.total_price > 0">
                  <p :class="payForYear ? 'dedicated-tariff__old-price' : ''">
                    ({{ data.server.currency_symbol }}{{ slot.total_price }} / month)</p>
                  <p v-if="payForYear">
                    {{ data.server.currency_symbol }}{{ slot.total_price12 }} / month
                  </p>
                </div>
                <template v-if="slot.part_id != null && slot.selectedBusIndex != null">
                  <div class="dedicated-tariff__ext-board-disk"
                    v-for="(driveSlot, indexDriveSlot) of slot.boards[slot.selectedBusIndex].driveSlots"
                    :key="driveSlot.key">
                    <p>{{ driveSlot.type }}:</p>
                    <select v-model="driveSlot.part_id"
                      @change="setBusDrive($event, indexDriveSlot, indexBusSlot, slot.selectedBusIndex)">
                      <option :value="null">-</option>
                      <template v-for="drive of driveSlot.drives" :key="drive.id">
                        <option :value="drive.id" v-if="drive.available">{{ drive.description }}</option>
                      </template>
                    </select>
                    <div v-if="driveSlot.total_price > 0">
                      <p :class="payForYear ? 'dedicated-tariff__old-price' : ''">
                        ({{ data.server.currency_symbol }}{{ driveSlot.total_price }} / month)
                      </p>
                      <p v-if="payForYear">
                        {{ data.server.currency_symbol }}{{ driveSlot.total_price12 }} / month
                      </p>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>

          <div class="dedicated-tariff__data-item">
            <div class="dedicated-tariff__data-name">
              Port
            </div>
            <div class="dedicated-tariff__data-value">
              {{ data.server.port }}
            </div>
          </div>

          <div class="dedicated-tariff__data-item">
            <div class="dedicated-tariff__data-name">
              Bandwidth
            </div>
            <div class="dedicated-tariff__data-value">
              {{ data.server.traffic }}
            </div>
          </div>

          <div class="dedicated-tariff__data-item">
            <div class="dedicated-tariff__data-name">
              Setup time
            </div>
            <div class="dedicated-tariff__data-value">
              {{ data.server.comment }}
            </div>
          </div>

          <div class="dedicated-tariff__data-item">
            <div class="dedicated-tariff__data-name">
              Location
            </div>
            <div class="dedicated-tariff__data-value">
              {{ data.server.dc_name }}
            </div>
          </div>

          <div class="dedicated-tariff__data-item">
            <div class="dedicated-tariff__data-name">
              Operation system
            </div>
            <div class="dedicated-tariff__data-value">
              <select v-model="data.os" @change="setOs">
                <option value="-">(choose)</option>
                <option :value="el.value" v-for="el of data.operatingSystems" :key="el.value">{{ el.text }}</option>
              </select>
            </div>
          </div>

          <div class="dedicated-tariff__data-item">
            <div class="dedicated-tariff__data-name">
              Extra IP
            </div>
            <div class="dedicated-tariff__data-value">
              <input type="text" :value="data.ip.qt" @input="setNumberIp($event)">
              <div v-if="data.ip.total_price > 0">
                <p :class="payForYear ? 'dedicated-tariff__old-price' : ''">
                  ( {{ data.server.currency_symbol }}{{ data.ip.price }} / month )
                </p>
                <p v-if="payForYear">
                  {{ data.server.currency_symbol }}{{ data.ip.price12 }} / month
                </p>
              </div>
            </div>
          </div>

          <div class="dedicated-tariff__software">
            <h6 class="dedicated-tariff__software-title">Software:</h6>
            <div class="dedicated-tariff__software-item" v-for="(el) of data.soft" :key="el.id">
              <div class="dedicated-tariff__software-action">
                <input type="checkbox" :disabled="!el.for_os.includes(data.os)" v-model="el.checked">
              </div>
              <div class="dedicated-tariff__software-name">
                {{ el.name }}, {{ el.type }}
              </div>
              <div className="dedicated-tariff__software-price">
                <div v-if="el.price == 0">{{ el.price_title }}</div>
                <div v-if="el.price != 0">
                  <p :class="payForYear ? 'dedicated-tariff__old-price' : ''">
                    {{ data.server.currency_symbol }}{{ el.price }} / month
                  </p>
                  <p v-if="payForYear">
                    {{ data.server.currency_symbol }}{{ el.price12m }} / month
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
        <div class="dedicated-tariff__order">
          <div class="dedicated-tariff__order-inner">
            <h5 class="dedicated-tariff__order-title">Order</h5>
            <h6 class="dedicated-tariff__order-name">{{ data.server.name }} ({{ data.server.dc_name }})</h6>
            <div class="dedicated-tariff__order-group">
              <div class="dedicated-tariff__order-item">
                <div class="dedicated-tariff__order-item-name">
                  Chassis:
                </div>
                <div class="dedicated-tariff__order-item-value">
                  <div>{{ data.server.CPU }}, {{ data.server.description }}</div>
                  <div className="dedicated-tariff__order-item-price">
                    <div className="dedicated-tariff__old-price" v-if="payForYear">
                      ({{ data.server.currency_symbol }}{{ totalPriceChassis.month }} / month )
                    </div>
                    <div>({{ data.server.currency_symbol }}{{ totalPriceChassis.total }} / month ) </div>
                  </div>
                </div>
              </div>

              <div class="dedicated-tariff__order-item" v-if="data.cpu != undefined">
                <div class="dedicated-tariff__order-item-name">
                  CPU:
                </div>
                <div className="dedicated-tariff__order-item-value">
                  <div>{{ data.cpu.cpuInstallNumber }}x {{
                    data?.cpu?.cpuCanBeInstall.find((el: any) => { return el?.id == data?.cpu?.partId })?.name
                  }}</div>
                  <div className="dedicated-tariff__order-item-price">
                    <p className="dedicated-tariff__old-price" v-if="payForYear">
                      ({{ data.server.currency_symbol }}{{ totalPriceCPU.month }} / month )
                    </p>
                    <p>({{ data.server.currency_symbol }}{{ totalPriceCPU.total }} / month )</p>
                  </div>
                </div>
              </div>

              <div class="dedicated-tariff__order-item">
                <div class="dedicated-tariff__order-item-name">
                  RAM:
                </div>
                <div className="dedicated-tariff__order-item-value">
                  <p>{{ data?.ram?.value }} {{ data?.ram?.part.class_desc.params.units }}</p>
                  <div className="dedicated-tariff__order-item-price">
                    <p className="dedicated-tariff__old-price" v-if="payForYear">
                      ({{ data.server.currency_symbol }}{{ totalPriceRam.month }} / month )
                    </p>
                    <p>({{ data.server.currency_symbol }}{{ totalPriceRam.total }} / month )</p>
                  </div>
                </div>
              </div>

              <div class="dedicated-tariff__order-item">
                <div class="dedicated-tariff__order-item-name">
                  DISKS:
                </div>
                <div class="dedicated-tariff__order-item-value">
                  <div v-for="slot of data?.drives?.drivesSlots" :key="slot.key" :style="{ marginBottom: '4px' }">
                    <div>
                      {{
                        slot.canBeInstall.find((item) => {
                          return item.id == slot.part_id;
                        })?.description
                      }}
                    </div>
                    <div className="dedicated-tariff__order-item-price">
                      <div v-if="slot.total_price > 0">
                        <p :class="payForYear ? 'dedicated-tariff__old-price' : ''">
                          ({{ data.server.currency_symbol }}{{ slot.total_price }} / month )
                        </p>
                        <p v-if="payForYear">{{ data.server.currency_symbol }}{{ slot.total_price12 }} / month </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="dedicated-tariff__order-item" v-if="data.bus != undefined">
                <div class="dedicated-tariff__order-item-name">
                  Extension board:
                </div>
                <div class="dedicated-tariff__order-item-value">
                  <div v-if="!data.bus.slots.some((el) => el.part_id != null)">-</div>
                  <div class="dedicated-tariff__order-ext-board" v-for="slot of data.bus.slots">
                    <div v-if="slot.part_id != null">
                      <div>
                        {{slot.boards.find((board) => {
                          return board.id == slot.part_id;
                        })?.description}}
                      </div>
                      <div class="dedicated-tariff__order-item-price">
                        <div>
                          <p :class="payForYear ? 'dedicated-tariff__old-price' : ''">
                            ({{ data.server.currency_symbol }}{{ slot.total_price }} / month)
                          </p>
                          <p v-if="payForYear">{{ data.server.currency_symbol }}{{ slot.total_price12 }} / month </p>
                        </div>
                      </div>
                    </div>

                    <template v-if="slot.part_id != null && slot.selectedBusIndex != null">
                      <div class="dedicated-tariff__order-ext-board-disks" :style="{ paddingLeft: '15px' }"
                        v-for="driveSlot of slot.boards[slot.selectedBusIndex].driveSlots" :key="driveSlot.key">
                        <p v-if="driveSlot.part_id == null">-</p>
                        <p>
                          {{driveSlot.drives.find((drive) => {
                            return drive.id == driveSlot.part_id;
                          })?.description}}
                        </p>
                        <div className="dedicated-tariff__order-item-price">
                          <div v-if="driveSlot.price > 0">
                            <p :class="payForYear ? 'dedicated-tariff__old-price' : ''">
                              ({{ data.server.currency_symbol }}{{ driveSlot.total_price }} /
                              month)
                            </p>
                            <p v-if="payForYear">{{ data.server.currency_symbol }}{{ driveSlot.total_price12 }} / month
                            </p>
                          </div>
                        </div>
                      </div>
                    </template>
                  </div>
                </div>
              </div>

              <div class="dedicated-tariff__order-item">
                <div class="dedicated-tariff__order-item-name">
                  Port:
                </div>
                <div class="dedicated-tariff__order-item-value">
                  {{ data.server.port }}
                </div>
              </div>

              <div class="dedicated-tariff__order-item">
                <div class="dedicated-tariff__order-item-name">
                  Bandwidth:
                </div>
                <div class="dedicated-tariff__order-item-value">
                  {{ data.server.traffic }}
                </div>
              </div>

              <div class="dedicated-tariff__order-item">
                <div class="dedicated-tariff__order-item-name">
                  Setup time:
                </div>
                <div class="dedicated-tariff__order-item-value">
                  {{ data.server.comment }}
                </div>
              </div>

              <div class="dedicated-tariff__order-item">
                <div class="dedicated-tariff__order-item-name">
                  Location:
                </div>
                <div class="dedicated-tariff__order-item-value">
                  {{ data.server.dc_name }}
                </div>
              </div>

              <div class="dedicated-tariff__order-item">
                <div class="dedicated-tariff__order-item-name">
                  Operation system:
                </div>
                <div class="dedicated-tariff__order-item-value">
                  {{ data.os }}
                </div>
              </div>

              <div class="dedicated-tariff__order-item">
                <div class="dedicated-tariff__order-item-name">
                  server price:
                </div>
                <div class="dedicated-tariff__order-item-value">
                  <span class="dedicated-tariff__order-price">{{ data.server.currency_symbol }}{{ totalPriceServer
                    }}</span>
                  <span> / month</span>
                </div>
              </div>
            </div>

            <div class="dedicated-tariff__order-group" v-if="data.ip.qt > 0">
              <div class="dedicated-tariff__order-item">
                <div class="dedicated-tariff__order-item-name">
                  Extra IP:
                </div>
                <div class="dedicated-tariff__order-item-value">
                  <div>qt. {{ data.ip.qt }} pcs.</div>
                  <div class="dedicated-tariff__order-item-price" :style="{ paddingLeft: '6px' }">
                    <p :class="payForYear ? 'dedicated-tariff__old-price' : ''">
                      ({{ data.server.currency_symbol }}{{ data.ip.price }} / month )</p>
                    <p v-if="payForYear">{{ data.server.currency_symbol }}{{ data.ip.price12 }} / month </p>
                  </div>
                </div>
              </div>
            </div>

            <template v-for="el of data.soft" :key="el.id">
              <div class="dedicated-tariff__order-group" v-if="el.checked === true">
                <div class="dedicated-tariff__order-item">
                  <div class="dedicated-tariff__order-item-name">
                    {{ el.name }}, {{ el.type }}
                  </div>
                  <div class="dedicated-tariff__order-item-value">
                    <div className="dedicated-tariff__software-price">
                      <div v-if="el.price == 0">{{ el.price_title }}</div>
                      <div v-if="el.price != 0">
                        <p :class="payForYear ? 'dedicated-tariff__old-price' : ''">{{ data.server.currency_symbol
                          }}{{ el.price }} / month </p>
                        <p v-if="payForYear">{{ data.server.currency_symbol }}{{ el.price12m }} / month </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </template>

            <div class="dedicated-tariff__order-item">
              <div class="dedicated-tariff__order-item-name">
                Total:
              </div>
              <div class="dedicated-tariff__order-item-value">
                <span class="dedicated-tariff__order-price" data-test="totalOrderPrice">
                  {{ data.server.currency_symbol }}{{ totalOrderPrice }}
                </span>
              </div>
            </div>

            <div>
              <label>
                <input name="payForYear" type="checkbox" v-model="payForYear" />
                <span> payment per year</span>
              </label>
            </div>

            <button class="dedicated-tariff__order-btn" type="button" @click="addToCart" data-test="btn_add_cart">add to cart</button>
          </div>
        </div>
      </div>
    </div>

    <div class="content" v-if="done == false">...loading</div>
    <Error :msg="errorMsg" v-if="errorMsg != ''" />
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { apiDedicated } from '../api/index.ts';
import Error from '../components/Error.vue';
import { useCartStore } from '../stores/cart.ts';
const cartStore = useCartStore();

import { type TariffDedicated } from "@/types/tariff-dedicated";

const router = useRouter();
const route = useRoute();

const data = ref<TariffDedicated>();
const errorMsg = ref<string>('');
const done = ref<boolean>(false);
const payForYear = ref<boolean>(false);

let dataBusInitial: TariffDedicated['bus'];

onMounted(async () => {
  let res = await apiDedicated.getDedicatedItem(Number(route.params.id)).catch((err) => {
    errorMsg.value = err.message;
  });
  if (res != undefined) {
    if (res.data.bus != undefined) {
      dataBusInitial = structuredClone(res.data.bus);
    }
    data.value = structuredClone(res.data);
  }
  done.value = true;
})

const totalPriceChassis = computed(() => {
  let totalPriceMonth = data.value?.container?.price!;
  let totalPriceYear = payForYear.value ? (totalPriceMonth * .9) : totalPriceMonth;
  return {
    month: totalPriceMonth,
    total: Math.round(totalPriceYear * 100) / 100
  }
});

let totalPriceCPU = computed(() => {
  let cpu = data.value?.cpu?.cpuCanBeInstall.find((el) => {
    return el.id == data.value?.cpu?.partId;
  })
  let totalPriceServerMonth = cpu && cpu?.price * data.value?.cpu?.cpuInstallNumber!;
  let totalPriceServerYear = payForYear.value ? (totalPriceServerMonth! * .9) : totalPriceServerMonth;
  return {
    month: totalPriceServerMonth,
    total: Math.round(totalPriceServerYear! * 100) / 100
  }
});

let totalPriceRam = computed(() => {
  let totalPriceMonth = data.value?.ram?.part?.price! * (data.value?.ram?.value! / data.value?.ram?.min!);
  let totalPriceYear = payForYear.value ? (totalPriceMonth * .9) : totalPriceMonth;
  return {
    month: totalPriceMonth,
    total: Math.round(totalPriceYear * 100) / 100
  }
});

function checkAvailabilitySataDrives(): void {
  let basketsSum = 0;
  if (data.value?.drives?.baskets != undefined) {
    basketsSum = data.value.drives.baskets.reduce((acc, el) => {
      acc += el;
      return acc;
    }, 0);
  }

  let drivesSlotsData = data.value?.drives?.drivesSlots.reduce((acc, el) => {
    acc.cellsOccup += el.occup_cells;
    if (el.type == 'SATA' && el.part_id != null) {
      acc.slotsOccup++;
    }
    return acc;
  }, { cellsOccup: 0, slotsOccup: 0 });

  let busSlotsData = { cellsOccup: 0, slotsOccup: 0 };
  if (data.value?.bus?.slots != undefined) {
    busSlotsData = data.value.bus.slots.reduce((acc, busSlot) => {
      busSlot.boards.forEach((board: any) => {
        board.driveSlots.forEach((driveSlot: any) => {
          acc.cellsOccup += driveSlot.occup_cells;
          if (driveSlot.type == 'SATA' && driveSlot.part_id != null) {
            acc.slotsOccup++;
          }
        })
      });
      return acc;
    }, { cellsOccup: 0, slotsOccup: 0 });
  }

  let slotsOccup = (drivesSlotsData?.slotsOccup ?? 0);
  let checkMaxParts = data.value?.drives?.cells?.max_parts! >= (slotsOccup + 1);
  let cellsOccup = (drivesSlotsData?.cellsOccup ?? 0) + (busSlotsData.cellsOccup ?? 0);
  let cellsFree = data.value?.drives?.cells?.count! - cellsOccup;

  data.value?.drives?.drivesSlots.forEach((slot) => {
    if (slot.type == 'SATA') {
      slot.canBeInstall.forEach((drive) => {
        let available = true;
        // by how much does the total number of occupied cells increase when the disk is installed
        let increasCells = drive.class_desc.cells - slot.occup_cells;

        if (data.value?.drives?.baskets != undefined) {
          // checking disk inaccessibility by baskets 
          let diskInaccessibilityBaskets = (cellsOccup + increasCells) > basketsSum;
          if (data.value.drives.baskets.length > slotsOccup) {
            if (checkMaxParts == false) {
              if (slot.part_id != null) {
                diskInaccessibilityBaskets && (available = false);
              } else {
                available = false;
              }
            } else {
              diskInaccessibilityBaskets && (available = false);
            }
          } else if (data.value.drives.baskets.length == slotsOccup) {
            if (slot.part_id != null) {
              diskInaccessibilityBaskets && (available = false);
            } else {
              available = false;
            }
          } else if (data.value.drives.baskets.length < slotsOccup) {
            console.error('checkAvailabilitySataDrives: error check available disk by baskets');
          }
        } else {
          // checking disk inaccessibility by cells
          let diskInaccessibilityCells = increasCells > cellsFree;
          if (data.value?.drives?.cells?.count! > cellsOccup) {
            if (checkMaxParts == false) {
              if (slot.part_id != null) {
                diskInaccessibilityCells && (available = false);
              } else {
                available = false;
              }
            } else {
              diskInaccessibilityCells && (available = false);
            }
          } else if (data.value?.drives?.cells.count == cellsOccup) {
            if (slot.part_id != null) {
              diskInaccessibilityCells && (available = false);
            } else {
              available = false;
            }
          } else if (data.value?.drives?.cells?.count! < cellsOccup) {
            console.error('checkAvailabilitySataDrives: error check available disk by cells');
          }
        }
        drive.available = available;
      })
    }
  });

  if (data.value?.bus != undefined) {
    data.value.bus.slots.forEach((busSlot) => {
      busSlot.boards.forEach(board => {
        board.driveSlots.forEach((driveSlot) => {
          if (driveSlot.type == 'SATA') {
            driveSlot.drives.forEach((drive) => {
              let available = true;
              let increasCells = drive.class_desc.cells - driveSlot.occup_cells;
              if (data.value?.drives?.baskets != undefined) {
                let diskInaccessibilityBaskets = (cellsOccup + increasCells) > basketsSum;
                if (data.value.drives.baskets.length > slotsOccup) {
                  diskInaccessibilityBaskets && (available = false);
                } else if (data.value.drives.baskets.length == slotsOccup) {
                  if (driveSlot.part_id != null) {
                    diskInaccessibilityBaskets && (available = false);
                  } else {
                    available = false;
                  }
                } else if (data.value.drives.baskets.length < slotsOccup) {
                  console.error('checkAvailabilitySataDrives for BUS: error check available disk by baskets');
                }
              } else {
                let diskInaccessibilityCells = increasCells > cellsFree;
                if (data.value?.drives?.cells?.count! > cellsOccup) {
                  if (checkMaxParts == false) {
                    if (driveSlot.part_id != null) {
                      diskInaccessibilityCells && (available = false);
                    } else {
                      available = false;
                    }
                  } else {
                    diskInaccessibilityCells && (available = false);
                  }
                } else if (data.value?.drives?.cells?.count == cellsOccup) {
                  if (driveSlot.part_id != null) {
                    diskInaccessibilityCells && (available = false);
                  } else {
                    available = false;
                  }
                } else if (data.value?.drives?.cells?.count! < cellsOccup) {
                  console.error('checkAvailabilitySataDrives for BUS: error check available disk by cells');
                }
              }
              drive.available = available;
            })
          }
        })
      });
    });
  }
}

function setDrives(e: Event, slotIndex: number, slotType: string): void {
  let slot = data.value?.drives?.drivesSlots[slotIndex];
  if (slot != undefined) {
    if (slot.part_id == null) {
      slot.price = 0;
      slot.total_price = 0;
      slot.total_price12 = 0;
      slot.occup_cells = 0;
    } else {
      let selectedDrive = slot.canBeInstall.find((drive) => {
        return drive.id == slot.part_id;
      })
      if (selectedDrive == undefined) {
        console.error('setDrives: can not find drive for DRIVES ', slot.part_id);
      } else {
        slot.price = selectedDrive.price;
        slot.total_price = selectedDrive.price;
        slot.total_price12 = Math.round((selectedDrive.price * .9) * 100) / 100;
        slot.occup_cells = selectedDrive.class_desc.cells;
      }
    }
  } else {
    console.error('setDrives: can not find slot ', slotIndex);
  }
  // check availabillity of all SATA drives for installation (for all drives and bus slots)
  if (slotType == 'SATA') {
    checkAvailabilitySataDrives();
  }
}

function setBus(e: Event, slotIndex: number): void {
  let busSlot = data.value?.bus?.slots[slotIndex];
  if (busSlot == undefined) {
    console.error('expansion board installation error')
  } else {
    if (busSlot.part_id == null) {
      busSlot.price = 0;
      busSlot.total_price = 0;
      busSlot.total_price12 = 0;
      busSlot.selectedBusIndex = null;
    } else {
      let selectedBusIndex = busSlot.boards.findIndex((bus) => {
        return bus.id == busSlot.part_id;
      });
      let selectedBus = busSlot.boards[selectedBusIndex];
      if (selectedBus == undefined) {
        console.error('setBus: can not find bus ');
      } else {
        busSlot.price = selectedBus.price;
        busSlot.total_price = selectedBus.price;
        busSlot.total_price12 = Math.round((selectedBus.price * .9) * 100) / 100;
        busSlot.selectedBusIndex = selectedBusIndex;
      }
    }

    // setting the disk slots of all other expansion cards of the slot to the initial values received from the server
    busSlot.boards.forEach((board) => {
      if (board.id != busSlot.part_id && dataBusInitial) {
        let dataBoardInitial = structuredClone(dataBusInitial).slots[slotIndex].boards.find((el) => { return el.id == board.id });
        if (dataBoardInitial == undefined) {
          console.error('setBus: can not find board in dataBusInitial ', board.id);
        } else {
          board.driveSlots = dataBoardInitial.driveSlots;
        }
      }
    });
  }

  checkAvailabilitySataDrives();
}

function setBusDrive(e: Event, indexDriveSlot: number, indexBusSlot: number, indexBord: number): void {
  let busSlot = data.value?.bus?.slots[indexBusSlot];
  if (busSlot == undefined) {
    console.error('setBusDrive: can not find bus slot with index ', indexBusSlot);
  } else {
    let boards = busSlot.boards;
    let board = boards[indexBord];
    let driveSlots = board.driveSlots;
    let driveSlot = driveSlots[indexDriveSlot];
    if (driveSlot.part_id == null) {
      driveSlot.price = 0;
      driveSlot.total_price = 0;
      driveSlot.total_price12 = 0;
      driveSlot.occup_cells = 0;
    } else {
      let selectedDriveIndex = driveSlot.drives.findIndex((drive) => {
        return drive.id == driveSlot.part_id;
      });
      let selectedDrive = driveSlot.drives[selectedDriveIndex];
      if (selectedDrive == undefined) {
        console.error("setBusDrive: can't find bus drive");
      } else {
        driveSlot.price = selectedDrive.price;
        driveSlot.total_price = selectedDrive.price;
        driveSlot.total_price12 = Math.round((selectedDrive.price * .9) * 100) / 100;
        driveSlot.occup_cells = selectedDrive.class_desc.cells;
      }
    }
  }

  checkAvailabilitySataDrives();
}

function setOs(): void {
  data.value?.soft.forEach((el) => {
    if (data.value?.os != undefined && !el.for_os.includes(data.value.os)) {
      el.checked = false;
    }
  })
}

function setNumberIp(e: Event): void {
  const target = e.target as HTMLInputElement;
  if (target != null && data.value != undefined) {
    target.value = target.value.replace(/\D/g, "");
    target.value = target.value.replace(/^0/g, "");
    if (+target.value >= 101) {
      let replacer = target.value.match(/(.{1,3})/);
      if (replacer != null) {
        target.value = target.value.replace(/(.{4,})/g, replacer[0]);
      }
    }
    let qt = +target.value;
    let total_price = qt * +data.value.ip.price;
    total_price = Math.round(total_price * 100) / 100
    let total_price12 = qt * +data.value.ip.price12 * 12;
    total_price12 = Math.round(total_price12 * 100) / 100;
    data.value.ip = {
      ...data.value.ip,
      qt,
      total_price,
      total_price12
    }
  }
}

let totalPriceServer = computed(() => {
  let res = 0;
  if (data?.value?.server.class != 'container') {
    let totalServerPriceMonth = data?.value?.server.price!;
    let totalServerPriceYear = payForYear.value ? (totalServerPriceMonth * .9) : totalServerPriceMonth;
    let totalServerPrice = {
      month: totalServerPriceMonth,
      total: Math.round(totalServerPriceYear * 100) / 100
    }
    res += totalServerPrice.total;
  } else if (data.value.server.class == 'container') {
    res += totalPriceChassis.value.total;

    if (data.value?.cpu != undefined) {
      res += totalPriceCPU.value.total;
    }

    res += totalPriceRam.value.total;

    let drivesPrice = data.value?.drives?.drivesSlots.reduce((acc, slot) => {
      if (slot.part_id != null) {
        acc += payForYear.value ? slot.total_price12 : slot.total_price;
      }
      return acc;
    }, 0);
    res += drivesPrice!;

    if (data.value?.bus?.slots != undefined) {
      let busPrice = data.value.bus?.slots.reduce((acc, busSlot) => {
        if (busSlot.part_id != null) {
          acc += payForYear.value ? busSlot.total_price12 : busSlot.total_price;
          let installedBus = busSlot.boards.find((board) => {
            return board.id == busSlot.part_id;
          })
          if (installedBus == undefined) {
            console.error('totalPriceServer ', 'error in busPrice');
          } else {
            installedBus.driveSlots.forEach((driveSlot) => {
              if (driveSlot.part_id != null) {
                acc += payForYear.value ? driveSlot.total_price12 : driveSlot.total_price;
              }
            })
          }
        }
        return acc;
      }, 0);
      res += busPrice;
    }
  }
  return Math.round(res * 100) / 100;
})

let totalOrderPrice = computed(() => {
  let res = totalPriceServer.value;

  res = payForYear.value ? res * 12 : res;
  res += payForYear.value ? data?.value?.ip.total_price12! : data?.value?.ip.total_price!;

  res += data?.value?.soft.reduce((acc: any, el: any) => {
    if (el.checked === true) {
      let price = payForYear.value ? el.price12m * 12 : el.price;
      acc += price;
    }
    return acc;
  }, 0);

  return Math.round(res * 100) / 100;
})

function addToCart(e: Event): void {
  const target = e.target as HTMLButtonElement;
  target.disabled = true;
  let order = {
    ...data.value,
    payForYear: payForYear.value,
    totalPriceServer: totalPriceServer.value,
    totalOrderPrice: totalOrderPrice.value
  }
  let cart = [];
  let localStorageCart = localStorage.getItem('cart');
  if (localStorageCart != null) {
    cart = JSON.parse(localStorageCart);
  }
  cart.push(order);
  localStorage.setItem('cart', JSON.stringify(cart));
  cartStore.setNumberItemsCart();
  router.push('/cart');
}

</script>