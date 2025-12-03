<template>
  <div class="app-shell">
    <header class="app-header">
      <div class="app-title">
        Faculty Result Processing System
      </div>
      <nav class="btn-row">
        <RouterLink to="/" class="btn outline">Overview</RouterLink>
        <RouterLink to="/lecturer" class="btn outline">Lecturer</RouterLink>
        <RouterLink to="/student" class="btn outline">Student</RouterLink>
        <RouterLink to="/admin" class="btn outline">Admin</RouterLink>
      </nav>
    </header>

    <main class="app-main">
      <RouterView />
    </main>

    <footer class="footer">
      High academic relevance • Automates result computation • Clear roles for lecturers, students, and admin
    </footer>
  </div>
</template>

<script setup>
</script>


