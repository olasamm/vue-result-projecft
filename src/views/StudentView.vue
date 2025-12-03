<template>
  <section class="card">
    <h1>Student Result Portal</h1>
    <p class="card-subtitle">
      Students can securely view their processed results once they have been approved and published by Admin.
    </p>

    <div style="margin-top: 1.5rem; display: grid; gap: 1rem; max-width: 420px;">
      <div>
        <label>Matric / Registration Number</label>
        <input
          v-model="matric"
          type="text"
          placeholder="e.g. CSC/19/1234"
          style="width:100%; padding:0.5rem; border-radius:0.5rem; border:1px solid #4b5563; background:#020617; color:#e5e7eb;"
        />
      </div>

      <div>
        <label>Session / Semester</label>
        <select
          v-model="session"
          style="width:100%; padding:0.5rem; border-radius:0.5rem; border:1px solid #4b5563; background:#020617; color:#e5e7eb;"
        >
          <option>2024/2025 - 1st Semester</option>
          <option>2024/2025 - 2nd Semester</option>
        </select>
      </div>

      <button
        class="btn primary"
        style="align-self:flex-start; margin-top:0.5rem;"
        @click="fetch"
        :disabled="!matric.trim()"
      >
        Fetch results
      </button>
    </div>

    <p class="tagline">
      Only **approved** results are shown here. Ask your lecturer or the admin office if you don’t see your course yet.
    </p>

    <div
      v-if="resultsForStudent.length"
      style="margin-top:1.5rem; border-radius:0.75rem; border:1px solid #334155; padding:1rem; background:rgba(15,23,42,0.9); overflow-x:auto;"
    >
      <strong>Approved results for {{ matric }}</strong>
      <table style="width:100%; margin-top:0.75rem; border-collapse:collapse; font-size:0.9rem; min-width:480px;">
        <thead>
          <tr style="text-align:left; border-bottom:1px solid #1f2937;">
            <th>Course</th>
            <th>CA</th>
            <th>Test</th>
            <th>Exam</th>
            <th>Final</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in resultsForStudent" :key="r.id">
            <td>{{ r.course }}</td>
            <td>{{ r.ca }}</td>
            <td>{{ r.test }}</td>
            <td>{{ r.exam }}</td>
            <td>{{ r.finalScore }}</td>
            <td>{{ r.grade }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p v-else-if="queried" style="margin-top:1rem; font-size:0.85rem; color:#9ca3af;">
      No approved results found yet for this matric number.
    </p>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useResultStore } from '../stores/resultStore';

const store = useResultStore();
const matric = ref('');
const session = ref('2024/2025 - 1st Semester'); // placeholder for future use
const queried = ref(false);

const resultsForStudent = computed(() =>
  matric.value.trim() ? store.approvedResultsByMatric(matric.value.trim()) : []
);

function fetch() {
  queried.value = true;
}
</script>

