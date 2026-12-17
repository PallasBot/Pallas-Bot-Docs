<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, useId } from 'vue'

const id = useId()
const content = ref<HTMLElement>()
const controls = ref<HTMLElement>()
const labels = ref<string[]>([])
const active = ref(0)
let panels: HTMLElement[] = []

function select(index: number) {
  active.value = index
  panels.forEach((panel, position) => {
    panel.hidden = position !== index
  })
}

onMounted(async () => {
  panels = Array.from(content.value?.querySelectorAll<HTMLElement>(':scope > [data-tab-label]') ?? [])
  if (panels.length < 2 || panels.some(panel => !panel.dataset.tabLabel)) return

  labels.value = panels.map(panel => panel.dataset.tabLabel!)
  await nextTick()
  panels.forEach((panel, index) => {
    panel.id = `${id}-panel-${index}`
    panel.setAttribute('role', 'tabpanel')
    panel.setAttribute('aria-labelledby', `${id}-tab-${index}`)
    panel.tabIndex = 0
  })
  select(0)
  revealHash(window.location.hash)
  window.addEventListener('hashchange', onHashChange)
  document.addEventListener('click', onAnchorClick, true)
})

onUnmounted(() => {
  window.removeEventListener('hashchange', onHashChange)
  document.removeEventListener('click', onAnchorClick, true)
})

function revealHash(hash: string) {
  if (!hash.startsWith('#')) return
  let anchor: string
  try {
    anchor = decodeURIComponent(hash.slice(1))
  } catch {
    return
  }
  const target = document.getElementById(anchor)
  if (!target) return
  const index = panels.findIndex(panel => panel.contains(target))
  if (index !== -1) select(index)
}

function onHashChange() {
  revealHash(window.location.hash)
}

function onAnchorClick(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest('a[href]') : null
  if (!(link instanceof HTMLAnchorElement) || link.pathname !== window.location.pathname
    || link.origin !== window.location.origin) return
  revealHash(link.hash)
}

function onKey(event: KeyboardEvent) {
  const last = labels.value.length - 1
  let index: number
  switch (event.key) {
    case 'ArrowLeft': index = active.value === 0 ? last : active.value - 1; break
    case 'ArrowRight': index = active.value === last ? 0 : active.value + 1; break
    case 'Home': index = 0; break
    case 'End': index = last; break
    default: return
  }
  event.preventDefault()
  select(index)
  controls.value?.querySelectorAll('button')[index]?.focus()
}
</script>

<template>
  <div class="doc-tabs">
    <div v-if="labels.length" ref="controls" class="tab-list" role="tablist" aria-label="选择配置路径" @keydown="onKey">
      <button
        v-for="(label, index) in labels"
        :id="`${id}-tab-${index}`"
        :key="index"
        type="button"
        role="tab"
        :aria-selected="active === index"
        :aria-controls="`${id}-panel-${index}`"
        :tabindex="active === index ? 0 : -1"
        @click="select(index)"
      >{{ label }}</button>
    </div>
    <div ref="content"><slot /></div>
  </div>
</template>

<style scoped>
.tab-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

button {
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  padding: 0.35rem 0.65rem;
  color: var(--vp-c-text-1);
}

button[aria-selected='true'] {
  border-color: var(--vp-c-brand-1);
  font-weight: 700;
  text-decoration: underline;
}

button:focus-visible,
.doc-tabs :deep([role='tabpanel']:focus-visible) {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.doc-tabs :deep([hidden]) {
  display: none !important;
}
</style>
