import { expect, test } from 'vitest';
import { mount } from '@vue/test-utils';

import ErrorComponent from '@/components/Error.vue';

test('testing the Error component', () => {
  const wrapper = mount(ErrorComponent, {
    props: {
      msg: 'Hello world'
    }
  })

  expect(wrapper.text()).toContain('Hello world');
})
