<template>
  <div>
    <!-- Hero -->
    <section class="hero">
      <div class="container">
        <h1>Discover Great<br/>Books</h1>
        <p>Explore our curated collection of literature, from timeless classics to modern masterpieces.</p>
        <div class="hero-stats">
          <div class="hero-stat">
            <span class="hero-stat-num">{{ books.length }}</span>
            <span class="hero-stat-label">Books</span>
          </div>
          <div class="hero-stat">
            <span class="hero-stat-num">{{ authors.length }}</span>
            <span class="hero-stat-label">Authors</span>
          </div>
          <div class="hero-stat">
            <span class="hero-stat-num">{{ genres.length }}</span>
            <span class="hero-stat-label">Genres</span>
          </div>
        </div>
      </div>
    </section>

    <div class="container">
      <!-- Featured Books -->
      <section class="section">
        <div class="section-header">
          <h2>All Books</h2>
          <NuxtLink to="/books" class="section-link">View all →</NuxtLink>
        </div>
        <div v-if="pending" class="loading-state">
          <div class="spinner" />
          Loading books…
        </div>
        <div v-else class="grid grid-books">
          <NuxtLink
            v-for="book in books"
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
              </div>
            </div>
          </NuxtLink>
        </div>
      </section>

      <!-- Authors -->
      <section class="section">
        <div class="section-header">
          <h2>Authors</h2>
          <NuxtLink to="/authors" class="section-link">View all →</NuxtLink>
        </div>
        <div class="grid grid-authors">
          <NuxtLink
            v-for="author in authors"
            :key="author.id"
            :to="`/authors/${author.id}`"
            class="author-card"
          >
            <div class="author-avatar">{{ initials(author.name) }}</div>
            <div class="author-info">
              <h3>{{ author.name }}</h3>
              <p>{{ author.nationality }}</p>
              <p class="author-bio">{{ author.bio }}</p>
            </div>
          </NuxtLink>
        </div>
      </section>

      <!-- Genres -->
      <section class="section">
        <div class="section-header">
          <h2>Browse by Genre</h2>
          <NuxtLink to="/genres" class="section-link">View all →</NuxtLink>
        </div>
        <div class="grid grid-genres">
          <NuxtLink
            v-for="genre in genres"
            :key="genre.id"
            :to="`/genres/${genre.id}`"
            class="genre-card"
          >
            <span v-if="genre['parent-genre']" class="genre-parent">{{ genre['parent-genre'].name }}</span>
            <h3>{{ genre.name }}</h3>
            <p>{{ genre.description }}</p>
          </NuxtLink>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useBooks, useAuthors, useGenres } from '~/composables/useApi'

const { data: books, pending } = useAsyncData('books', useBooks, { default: () => [] })
const { data: authors } = useAsyncData('authors', useAuthors, { default: () => [] })
const { data: genres } = useAsyncData('genres', useGenres, { default: () => [] })

function initials(name: string) {
  return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
}
</script>
