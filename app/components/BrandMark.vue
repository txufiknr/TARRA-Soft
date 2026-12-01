<script setup lang="ts">
withDefaults(defineProps<{ light?: boolean; compact?: boolean }>(), {
  light: false,
  compact: false
});
</script>

<template>
  <span class="brand-lockup" :class="{ 'brand-lockup-light': light }">
    <svg class="brand-symbol" viewBox="220 210 590 405" role="img" aria-label="TARRA ribbon symbol" focusable="false">
      <defs>
        <linearGradient id="tarra-brand-top" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#7900df" /><stop offset="100%" stop-color="#087cff" />
        </linearGradient>
        <linearGradient id="tarra-brand-front" x1="5%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#6120d9" /><stop offset="100%" stop-color="#087cff" />
        </linearGradient>
      </defs>
      <path fill="url(#tarra-brand-top)" d="M231 335 L278 253 C292 231 314 219 342 219 H802 L755 295 C741 322 722 335 692 335 Z" />
      <path fill="#4b08bc" d="M381 603 V433 C381 377 418 335 477 335 H644 C590 355 540 379 496 410 C420 463 386 527 381 603 Z" />
      <path fill="url(#tarra-brand-front)" d="M381 603 C384 551 403 506 430 468 C470 416 532 379 644 335 C610 335 589 351 581 386 L553 516 C546 543 529 559 502 568 Z" />
    </svg>
    <span v-if="!compact" class="brand-wordmark" aria-label="TARRA Soft">
      <span>TARRA</span><span class="brand-soft">Soft</span>
    </span>
  </span>
</template>
