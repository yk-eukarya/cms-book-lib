<template>
  <div class="container">
    <div class="page-header">
      <h1>Authors</h1>
      <p>Meet the writers behind our collection</p>
    </div>

    <div v-if="pending" class="loading-state">
      <div class="spinner" /> Loading…
    </div>
    <div v-else class="grid grid-authors">
      <NuxtLink
        v-for="author in authors"
        :key="author.id"
        :to="`/authors/${author.id}`"
        class="author-card"
      >
        <div class="author-avatar">{{ initials(author.name) }}</div>
        <div class="author-info">
          <h3>{{ author.name }}</h3>
          <p>{{ author.nationality }} · Born {{ birthYear(author['birth-date']) }}</p>
          <p class="author-bio">{{ author.bio }}</p>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthors } from '~/composables/useApi'

const { data: authors, pending } = useAsyncData('authors', useAuthors, { default: () => [] })

function initials(name: string) {
  return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
}

function birthYear(d?: string) {
  return d ? new Date(d).getFullYear() : '?'
}
</script>
