import { expect, test, describe, it, beforeEach, afterEach, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils';

import TariffView from "@/views/TariffView.vue";
import type { VueWrapper } from '@vue/test-utils';

import { createRouter, createWebHistory } from 'vue-router';
import { routes } from "@/router";

import { createTestingPinia } from '@pinia/testing'
import { useCartStore } from '../stores/cart.ts';

import tariffJson from "../assets/data-files-tests/tariff-dedicated.json";

describe('describe | TariffView testing', () => {
    let router: ReturnType<typeof createRouter>;
    let wrapper: VueWrapper;
    type TCartStore = ReturnType<typeof useCartStore>
    let cartStore: TCartStore;
    beforeEach(async () => {
        router = createRouter({
            history: createWebHistory(),
            routes: routes,
        })

        vi.mock('@/api/index.ts', async (importOriginal) => {
            return {
                apiDedicated: {
                    getDedicatedItem: vi.fn(() => Promise.resolve(tariffJson))
                }
            }
        });

        wrapper = mount(TariffView, {
            global: {
                plugins: [
                    router,
                    createTestingPinia({
                        createSpy: vi.fn,
                    })
                ]
            }
        })

        cartStore = useCartStore();

    })
    afterEach(async () => {
        wrapper.unmount();
    })

    test('test | 1_TariffView testing', (context) => {
        expect(cartStore.getNumberItemsCart).toBe(0);
        const titlePage = wrapper.find('.dedicated-tariff__title');
        expect(titlePage.text()).toContain('Dedicated data Configuration:');
    })
    test('test | 2_TariffView testing', async (context) => {

        let payForYearCheckbox = wrapper.get('[name="payForYear"]');
        await payForYearCheckbox.setValue(true);

        let totalOrderPrice = wrapper.get('[data-test="totalOrderPrice"]');
        expect(totalOrderPrice.text()).toContain('$3110.4');
    })
})