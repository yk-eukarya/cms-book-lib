<template>
  <div class="container">
    <div class="page-header">
      <h1>Genres</h1>
      <p>Browse books by category</p>
    </div>

    <div v-if="pending" class="loading-state">
      <div class="spinner" /> Loading…
    </div>
    <div v-else class="grid grid-genres">
      <NuxtLink
        v-for="genre in genres"
        :key="genre.id"
        :to="`/genres/${genre.id}`"
        class="genre-card"
      >
        <span v-if="genre['parent-genre']" class="genre-parent">{{ genre['parent-genre'].name }}</span>
        <h3>{{ genre.name }}</h3>
        <p>{{ genre.description || 'Explore books in this genre.' }}</p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useGenres } from '~/composables/useApi'

const { data: genres, pending } = useAsyncData('genres', useGenres, { default: () => [] })
</script>
