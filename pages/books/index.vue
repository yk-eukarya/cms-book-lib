<template>
  <div class="container">
    <div class="page-header">
      <h1>Books</h1>
      <p>{{ filtered.length }} book{{ filtered.length !== 1 ? 's' : '' }} in our collection</p>
    </div>

    <!-- Filters -->
    <div class="filter-bar">
      <input
        v-model="search"
        class="search-input"
        type="search"
        placeholder="Search by title or author…"
      />
      <div class="filter-chips">
        <button class="chip" :class="{ active: !selectedGenre }" @click="selectedGenre = ''">All</button>
        <button
          v-for="genre in uniqueGenres"
          :key="genre"
          class="chip"
          :class="{ active: selectedGenre === genre }"
          @click="selectedGenre = genre"
        >
          {{ genre }}
        </button>
      </div>
    </div>

    <div v-if="pending" class="loading-state">
      <div class="spinner" />
      Loading…
    </div>
    <div v-else-if="!filtered.length" class="empty-state">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
      <p>No books found</p>
    </div>
    <div v-else class="grid grid-books">
      <NuxtLink
        v-for="book in filtered"
        :key="book.id"
        :to="`/books/${book.id}`"
        class="book-card"
      >
        <BookCover :src="book['cover-image']?.url" :isbn="book.isbn" :alt="book.title" />
        <div class="book-card-body">
          <div class="book-card-title">{{ book.title }}</div>
          <div class="book-card-author">{{ book.author?.name }}</div>
          <div class="book-card-meta">
            <span class="tag">{{ book.genre?.name }}</span>
            <span :class="`status status-${book.status}`">{{ book.status }}</span>
          </div>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useBooks } from '~/composables/useApi'

const { data: books, pending } = useAsyncData('books', useBooks, { default: () => [] })

const search = ref('')
const selectedGenre = ref('')

const uniqueGenres = computed(() =>
  [...new Set((books.value ?? []).map(b => b.genre?.name).filter(Boolean))]
)

const filtered = computed(() => {
  let list = books.value ?? []
  if (search.value) {
    const q = search.value.toLowerCase()
    list = list.filter(b =>
      b.title?.toLowerCase().includes(q) ||
      b.author?.name?.toLowerCase().includes(q)
    )
  }
  if (selectedGenre.value) {
    list = list.filter(b => b.genre?.name === selectedGenre.value)
  }
  return list
})
</script>
