<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{
  title: string
  link?: string
  route?: string
  target?: string
}>()

const href = computed(() => props.route
  ? withBase('/' + props.route.replace(/^\/+/, ''))
  : props.link)
const target = computed(() => !props.route && href.value ? props.target : undefined)
</script>

<template>
  <component
    :is="href ? 'a' : 'div'"
    class="ncard"
    :href="href"
    :target="target"
    :rel="target === '_blank' ? 'noopener noreferrer' : undefined"
  >
    <div class="card-title">{{ title }}</div>
    <div class="card-text"><slot /></div>
  </component>
</template>

<style scoped>
.ncard {
  display: block;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  margin-bottom: 1rem;
  padding: 1.25rem;
  color: var(--vp-c-text-1);
  overflow-wrap: anywhere;
}

a.ncard {
  font-weight: inherit;
  text-decoration: none;
}

a.ncard:hover,
a.ncard:focus-visible {
  border-color: var(--vp-c-brand-1);
}

a.ncard:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

a.ncard .card-title {
  text-decoration: underline;
  text-underline-offset: 0.18em;
}

.card-title {
  margin-bottom: 0.35rem;
  font-size: 1.25rem;
  font-weight: 650;
}
</style>
