<template>
  <div class="container">
    <div class="page-header">
      <h1>Publishers</h1>
      <p>Publishing houses in our collection</p>
    </div>

    <div v-if="pending" class="loading-state">
      <div class="spinner" /> Loading…
    </div>
    <div v-else class="grid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr));">
      <div v-for="pub in publishers" :key="pub.id" class="publisher-card">
        <h3>{{ pub.name }}</h3>
        <div class="meta-list" style="margin:12px 0 0;">
          <div class="meta-row">
            <span class="meta-label">Country</span>
            <span class="meta-value">{{ pub.country }}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Founded</span>
            <span class="meta-value">{{ pub['founded-year'] }}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Books</span>
            <span class="meta-value">{{ booksByPublisher(pub.id) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePublishers, useBooks } from '~/composables/useApi'

const { data: publishers, pending } = useAsyncData('publishers', usePublishers, { default: () => [] })
const { data: books } = useAsyncData('books', useBooks, { default: () => [] })

function booksByPublisher(id: string) {
  return (books.value ?? []).filter(b => b.publisher?.id === id).length
}
</script>
