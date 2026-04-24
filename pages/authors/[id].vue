<template>
  <div class="container">
    <button class="back-btn" @click="$router.back()">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
      Back
    </button>

    <div v-if="pending" class="loading-state">
      <div class="spinner" /> Loading…
    </div>
    <div v-else-if="!author" class="empty-state">
      <p>Author not found.</p>
    </div>
    <div v-else>
      <!-- Author header -->
      <div style="display:flex;gap:24px;align-items:flex-start;margin-bottom:40px;">
        <div class="author-avatar" style="width:80px;height:80px;font-size:2rem;flex-shrink:0;">
          {{ initials(author.name) }}
        </div>
        <div>
          <h1 style="font-size:2rem;font-weight:700;letter-spacing:-0.5px;margin-bottom:4px;">{{ author.name }}</h1>
          <p style="color:var(--color-text-muted);margin-bottom:16px;">
            {{ author.nationality }} · Born {{ formatDate(author['birth-date']) }}
          </p>
          <p style="line-height:1.75;max-width:640px;">{{ author.bio }}</p>
        </div>
      </div>

      <!-- Books by this author -->
      <div v-if="authorBooks.length" class="section">
        <div class="section-header">
          <h2>Books by {{ author.name }}</h2>
        </div>
        <div class="grid grid-books">
          <NuxtLink
            v-for="book in authorBooks"
            :key="book.id"
            :to="`/books/${book.id}`"
            class="book-card"
          >
            <BookCover :src="book['cover-image']?.url" :isbn="book.isbn" :alt="book.title" />
            <div class="book-card-body">
              <div class="book-card-title">{{ book.title }}</div>
              <div class="book-card-meta">
                <span class="tag">{{ book.genre?.name }}</span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthors, useBooks } from '~/composables/useApi'

const route = useRoute()

const { data: authors, pending } = useAsyncData('authors', useAuthors, { default: () => [] })
const { data: books } = useAsyncData('books', useBooks, { default: () => [] })

const author = computed(() => (authors.value ?? []).find(a => a.id === route.params.id))

const authorBooks = computed(() =>
  (books.value ?? []).filter(b => b.author?.id === route.params.id)
)

function initials(name: string) {
  return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
}

function formatDate(d?: string) {
  if (!d) return '?'
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}
</script>
