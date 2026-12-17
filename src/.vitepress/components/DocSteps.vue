<template>
  <div class="doc-steps"><slot /></div>
</template>

<style scoped>
.doc-steps :deep(ol) {
  padding-inline-start: 1.65rem;
}

.doc-steps :deep(ol > li) {
  padding-inline-start: 0.25rem;
  margin-block: 0.75rem;
}

.doc-steps :deep(ol > li::marker) {
  color: var(--vp-c-brand-1);
  font-weight: 700;
}
</style>
