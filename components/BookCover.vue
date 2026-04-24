<template>
  <img
    v-if="resolvedSrc && !errored"
    :src="resolvedSrc"
    :alt="alt"
    class="book-cover"
    @error="onError"
  />
  <div v-else class="book-cover-placeholder">
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
    <span>No cover</span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  // Direct URL from the book's cover-image field (highest priority)
  src?: string
  // ISBN for Open Library fallback
  isbn?: string
  alt?: string
}>()

const sources = computed(() => {
  const list: string[] = []
  if (props.src) list.push(props.src)
  if (props.isbn) {
    const normalized = props.isbn.replace(/[^0-9X]/gi, '')
    list.push(`https://covers.openlibrary.org/b/isbn/${normalized}-L.jpg`)
  }
  return list
})

const sourceIndex = ref(0)
const errored = ref(false)

const resolvedSrc = computed(() => sources.value[sourceIndex.value] ?? null)

function onError() {
  if (sourceIndex.value < sources.value.length - 1) {
    sourceIndex.value++
  } else {
    errored.value = true
  }
}

watch(sources, () => {
  sourceIndex.value = 0
  errored.value = false
})
</script>
