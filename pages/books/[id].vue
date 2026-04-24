<template>
  <div class="container">
    <button class="back-btn" @click="$router.back()">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
      Back
    </button>

    <div v-if="pending" class="loading-state">
      <div class="spinner" /> Loading…
    </div>
    <div v-else-if="!book" class="empty-state">
      <p>Book not found.</p>
    </div>
    <div v-else class="book-detail">
      <!-- Cover -->
      <div class="book-detail-cover">
        <BookCover :src="coverUrl" :isbn="book.isbn" :alt="book.title" />
      </div>

      <!-- Info -->
      <div class="book-detail-info">
        <h1>{{ book.title }}</h1>
        <NuxtLink
          v-if="book.author"
          :to="`/authors/${book.author.id}`"
          class="book-detail-author-link"
        >by {{ book.author.name }}</NuxtLink>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;">
          <span v-if="book.genre" class="tag tag-accent">{{ book.genre.name }}</span>
          <span :class="`status status-${book.status}`">{{ book.status }}</span>
          <span class="tag">{{ book.language }}</span>
        </div>

        <div class="meta-list">
          <div class="meta-row">
            <span class="meta-label">ISBN</span>
            <span class="meta-value">{{ book.isbn }}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Pages</span>
            <span class="meta-value">{{ book['page-count'] }}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Published</span>
            <span class="meta-value">{{ formatDate(book['published-date']) }}</span>
          </div>
          <div v-if="book.publisher" class="meta-row">
            <span class="meta-label">Publisher</span>
            <span class="meta-value">{{ book.publisher.name }}, {{ book.publisher.country }}</span>
          </div>
          <div v-if="book.author" class="meta-row">
            <span class="meta-label">Nationality</span>
            <span class="meta-value">{{ book.author.nationality }}</span>
          </div>
        </div>

        <div v-if="book.synopsis" class="synopsis-block">
          <h3>Synopsis</h3>
          <p>{{ book.synopsis }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useBooks } from '~/composables/useApi'

const route = useRoute()

const { data: books, pending } = useAsyncData('books', useBooks, { default: () => [] })

const book = computed(() =>
  (books.value ?? []).find(b => b.id === route.params.id)
)

const coverUrl = computed(() => book.value?.['cover-image']?.url)

function formatDate(d?: string) {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

useSeoMeta({
  title: () => book.value ? `${book.value.title} — Library` : 'Book — Library',
})
</script>
