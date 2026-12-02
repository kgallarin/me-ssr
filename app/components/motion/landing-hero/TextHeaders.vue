<script setup lang="ts">
  import { computed } from 'vue';

  import type { ITextHeader } from '@/types/SplitHeroAnimations.ts';
  import { motion } from 'motion-v';

  const props = defineProps<{
    pairedTextHeaders: ITextHeader;
  }>();

  const computedProps = computed(() => props.pairedTextHeaders);
</script>

<template>
  <motion.div
    data-testid="text-headers"
    :initial="computedProps.initial"
    :animate="computedProps.animation"
    :transition="computedProps.transition"
  >
    <h3
      data-testid="text-left"
      :class="[
        {
          'text-black':
            computedProps.direction === 'left' && computedProps.theme === 'dark',
        },
        computedProps.headerClasses,
      ]"
    >
      {{ computedProps.label }}
    </h3>
    <p
      data-testid="sub-text"
      :class="[
        {
          'text-black':
            computedProps.direction === 'right' && computedProps.theme === 'dark',
        },
        computedProps.subTextClasses,
      ]"
    >
      <slot
        name="sub-text"
        :direction="computedProps.direction"
        :theme="computedProps.theme"
      />
    </p>
  </motion.div>
</template>
