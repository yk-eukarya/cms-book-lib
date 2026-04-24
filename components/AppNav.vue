<template>
  <nav class="nav">
    <div class="container nav-inner">
      <NuxtLink to="/" class="nav-logo">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
        </svg>
        Library
      </NuxtLink>
      <ul class="nav-links">
        <li><NuxtLink to="/">Home</NuxtLink></li>
        <li><NuxtLink to="/books">Books</NuxtLink></li>
        <li><NuxtLink to="/authors">Authors</NuxtLink></li>
        <li><NuxtLink to="/genres">Genres</NuxtLink></li>
        <li><NuxtLink to="/publishers">Publishers</NuxtLink></li>
      </ul>
    </div>
  </nav>
</template>
