<template>
  <div class="container">
    <button class="back-btn" @click="$router.back()">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
      Back
    </button>

    <div v-if="pending" class="loading-state">
      <div class="spinner" /> Loading…
    </div>
    <div v-else-if="!genre" class="empty-state">
      <p>Genre not found.</p>
    </div>
    <div v-else>
      <div class="page-header">
        <span v-if="genre['parent-genre']" class="genre-parent" style="margin-bottom:10px;display:inline-block;">
          {{ genre['parent-genre'].name }}
        </span>
        <h1>{{ genre.name }}</h1>
        <p>{{ genre.description }}</p>
      </div>

      <div v-if="genreBooks.length" class="grid grid-books">
        <NuxtLink
          v-for="book in genreBooks"
          :key="book.id"
          :to="`/books/${book.id}`"
          class="book-card"
        >
          <BookCover :src="book['cover-image']?.url" :isbn="book.isbn" :alt="book.title" />
          <div class="book-card-body">
            <div class="book-card-title">{{ book.title }}</div>
            <div class="book-card-author">{{ book.author?.name }}</div>
          </div>
        </NuxtLink>
      </div>
      <div v-else class="empty-state">
        <p>No books in this genre yet.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useGenres, useBooks } from '~/composables/useApi'

const route = useRoute()

const { data: genres, pending } = useAsyncData('genres', useGenres, { default: () => [] })
const { data: books } = useAsyncData('books', useBooks, { default: () => [] })

const genre = computed(() => (genres.value ?? []).find(g => g.id === route.params.id))

const genreBooks = computed(() =>
  (books.value ?? []).filter(b => b.genre?.id === route.params.id)
)
</script>
