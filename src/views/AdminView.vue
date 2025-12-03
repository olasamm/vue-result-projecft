<template>
  <section class="card">
    <h1>Admin Review &amp; Publishing</h1>
    <p class="card-subtitle">
      Review computed results from lecturers, approve them, and publish so students can see their scores.
    </p>

    <div style="margin-top: 1.5rem; display: grid; gap: 1rem;">
      <div style="display:flex; gap:1rem; flex-wrap:wrap;">
        <select style="min-width:220px; padding:0.5rem; border-radius:0.5rem; border:1px solid #4b5563; background:#020617; color:#e5e7eb;">
          <option>All departments</option>
          <option>Computer Science</option>
          <option>Mathematics</option>
        </select>
        <select style="min-width:220px; padding:0.5rem; border-radius:0.5rem; border:1px solid #4b5563; background:#020617; color:#e5e7eb;">
          <option>2024/2025 - 1st Semester</option>
          <option>2024/2025 - 2nd Semester</option>
        </select>
      </div>

      <div class="pill" style="margin-top:0.5rem; max-width:max-content;">
        Pending results: {{ pendingCount }} • Approved: {{ approvedCount }}
      </div>

      <div
        v-if="results.length"
        style="margin-top:1rem; border-radius:0.75rem; border:1px solid #334155; padding:1rem; background:rgba(15,23,42,0.9); overflow-x:auto;"
      >
        <strong>Results awaiting your decision</strong>
        <table style="width:100%; margin-top:0.75rem; border-collapse:collapse; font-size:0.9rem; min-width:520px;">
          <thead>
            <tr style="text-align:left; border-bottom:1px solid #1f2937;">
              <th>Matric</th>
              <th>Name</th>
              <th>Course</th>
              <th>Final</th>
              <th>Grade</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in results" :key="r.id">
              <td>{{ r.matric }}</td>
              <td>{{ r.name }}</td>
              <td>{{ r.course }}</td>
              <td>{{ r.finalScore }}</td>
              <td>{{ r.grade }}</td>
              <td>
                <span v-if="r.approved">Approved</span>
                <span v-else>Pending</span>
              </td>
              <td>
                <button
                  v-if="!r.approved"
                  class="btn primary"
                  style="padding-inline:0.8rem; font-size:0.8rem;"
                  @click="approve(r.id)"
                >
                  Approve &amp; publish
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p v-else style="font-size:0.85rem; color:#9ca3af; margin-top:1rem;">
        No results have been submitted by lecturers yet.
      </p>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useResultStore } from '../stores/resultStore';

const store = useResultStore();
const { results } = storeToRefs(store);

const pendingCount = computed(
  () => results.value.filter((r) => !r.approved).length
);
const approvedCount = computed(
  () => results.value.filter((r) => r.approved).length
);

function approve(id) {
  store.approveResult(id);
}
</script>

