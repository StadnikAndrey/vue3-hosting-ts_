import { describe, expect, test, vi, beforeEach, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';

import type { VueWrapper } from '@vue/test-utils';

import { createRouter, createWebHistory } from 'vue-router';
import { routes } from "@/router";
const router = createRouter({
  history: createWebHistory(),
  routes: routes,
})

import dedicatedListJson from '@/assets/data-files/dedicated/dedicated-generated.json';
const mockServers = [dedicatedListJson[0]];

import HomeView from '@/views/HomeView.vue';

let wrapper: VueWrapper;

beforeEach(async () => {
  wrapper = mount(HomeView, {
    global: {
      plugins: [router]
    }
  })
})

afterEach(async () => {
  wrapper.unmount();
  vi.resetAllMocks();
})

describe('decribe | HomeView testing', () => {

  test('test HomeView | receiving data from the server without error', async () => {
    vi.mock('@/api/index.ts', async (importOriginal) => {
      return {
        apiDedicated: {
          getDedicatedList: vi.fn(() => Promise.resolve(mockServers))
        }
      }
    });

    const serverslist = wrapper.findAll('.dedicated__item');
    expect(serverslist).toHaveLength(1);
    expect(wrapper.html()).toContain('UA-Xeon');
  })

})