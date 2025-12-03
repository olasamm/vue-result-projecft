<template>
  <section class="card">
    <h1>Faculty Result Processing System</h1>
    <p class="card-subtitle">
      End‑to‑end workflow for managing continuous assessment, exams, result computation, and publishing.
    </p>

    <div class="role-grid">
      <div class="role-card">
        <h2 class="role-title">Lecturers</h2>
        <p class="role-desc">
          Upload CA, test, and exam scores securely for each course and student.
        </p>
        <div class="pill">
          <span class="pill-dot"></span>
          Score entry • CSV upload • Validation
        </div>
      </div>

      <div class="role-card">
        <h2 class="role-title">System Engine</h2>
        <p class="role-desc">
          Automatically computes final scores using configurable grading rules.
        </p>
        <div class="pill">
          Weighted averages • Grade bands • Audit trail
        </div>
      </div>

      <div class="role-card">
        <h2 class="role-title">Students</h2>
        <p class="role-desc">
          View results per semester, download transcripts, and track performance over time.
        </p>
        <div class="pill">
          Result history • GPA view • Export
        </div>
      </div>

      <div class="role-card">
        <h2 class="role-title">Admin</h2>
        <p class="role-desc">
          Review and approve results before publishing, manage users and academic sessions.
        </p>
        <div class="pill">
          Moderation • Approval flow • Publishing
        </div>
      </div>
    </div>

    <div class="btn-row">
      <RouterLink to="/lecturer" class="btn primary">
        Go to Lecturer workspace
      </RouterLink>
      <RouterLink to="/student" class="btn">
        Preview Student portal
      </RouterLink>
      <RouterLink to="/admin" class="btn outline">
        Open Admin console
      </RouterLink>
    </div>

    <p class="tagline">
      Designed for universities and colleges – **high academic relevance** and very practical for real‑world result processing.
    </p>
  </section>
</template>

<script setup>
</script>


