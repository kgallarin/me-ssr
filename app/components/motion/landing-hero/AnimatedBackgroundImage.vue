<script setup lang="ts">
  import type { NullableAnimatedBg } from '@/types/SplitHeroAnimations.ts';
  import { motion } from 'motion-v';

  defineProps<{
    config: NullableAnimatedBg;
  }>();
</script>

<template>
  <motion.div
    data-testid="animated-background-image"
    :class="config.bg?.classes"
    :animate="config.animation ?? {}"
    :transition="config.transition ?? {}"
    :style="{ backgroundImage: `url(${config.bg?.imagePath})` }"
  />
</template>
