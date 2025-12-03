<template>
  <section class="card">
    <h1>Lecturer Workspace</h1>
    <p class="card-subtitle">
      Enter CA, test, and exam scores for a student. The system will compute the final score and grade.
    </p>

    <div style="margin-top: 1.5rem; display: grid; gap: 1rem; max-width: 560px;">
      <div style="display:grid; gap:0.75rem;">
        <div style="display:grid; gap:0.5rem; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));">
          <div>
            <label>Matric No.</label>
            <input
              v-model="matric"
              type="text"
              placeholder="CSC/19/1234"
              style="width:100%; padding:0.5rem; border-radius:0.5rem; border:1px solid #4b5563; background:#020617; color:#e5e7eb;"
            />
          </div>
          <div>
            <label>Student Name</label>
            <input
              v-model="name"
              type="text"
              placeholder="Student name"
              style="width:100%; padding:0.5rem; border-radius:0.5rem; border:1px solid #4b5563; background:#020617; color:#e5e7eb;"
            />
          </div>
        </div>

        <div>
          <label>Course</label>
          <select
            v-model="course"
            style="width:100%; padding:0.5rem; border-radius:0.5rem; border:1px solid #4b5563; background:#020617; color:#e5e7eb;"
          >
            <option disabled value="">Select course</option>
            <option>CSC 201 - Data Structures</option>
            <option>MTH 101 - Calculus I</option>
            <option>PHY 102 - General Physics</option>
          </select>
        </div>

        <div style="display:grid; gap:0.5rem; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));">
          <div>
            <label>CA (30%)</label>
            <input
              v-model.number="ca"
              type="number"
              min="0"
              max="30"
              style="width:100%; padding:0.5rem; border-radius:0.5rem; border:1px solid #4b5563; background:#020617; color:#e5e7eb;"
            />
          </div>
          <div>
            <label>Test (20%)</label>
            <input
              v-model.number="test"
              type="number"
              min="0"
              max="20"
              style="width:100%; padding:0.5rem; border-radius:0.5rem; border:1px solid #4b5563; background:#020617; color:#e5e7eb;"
            />
          </div>
          <div>
            <label>Exam (50%)</label>
            <input
              v-model.number="exam"
              type="number"
              min="0"
              max="70"
              style="width:100%; padding:0.5rem; border-radius:0.5rem; border:1px solid #4b5563; background:#020617; color:#e5e7eb;"
            />
          </div>
        </div>
      </div>

      <button
        class="btn primary"
        style="align-self:flex-start; margin-top:0.5rem;"
        @click="saveResult"
        :disabled="!canSave"
      >
        Save &amp; compute
      </button>

      <p v-if="!canSave" style="font-size:0.8rem; color:#9ca3af;">
        Fill in matric number, name, course and all scores to compute result.
      </p>

      <div v-if="lastSaved" style="margin-top:1rem; border-radius:0.75rem; border:1px solid #334155; padding:1rem; background:rgba(15,23,42,0.9); overflow-x:auto;">
        <strong>Computed result (waiting for Admin approval)</strong>
        <table style="width:100%; margin-top:0.75rem; border-collapse:collapse; font-size:0.9rem; min-width:480px;">
          <thead>
            <tr style="text-align:left; border-bottom:1px solid #1f2937;">
              <th>Matric</th>
              <th>Name</th>
              <th>Course</th>
              <th>CA</th>
              <th>Test</th>
              <th>Exam</th>
              <th>Final</th>
              <th>Grade</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{{ lastSaved.matric }}</td>
              <td>{{ lastSaved.name }}</td>
              <td>{{ lastSaved.course }}</td>
              <td>{{ lastSaved.ca }}</td>
              <td>{{ lastSaved.test }}</td>
              <td>{{ lastSaved.exam }}</td>
              <td>{{ lastSaved.finalScore }}</td>
              <td>{{ lastSaved.grade }}</td>
              <td>{{ lastSaved.approved ? 'Approved' : 'Pending admin' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useResultStore } from '../stores/resultStore';

const store = useResultStore();
const { results } = storeToRefs(store);

const matric = ref('');
const name = ref('');
const course = ref('');
const ca = ref(null);
const test = ref(null);
const exam = ref(null);

const canSave = computed(() => {
  return (
    matric.value.trim() &&
    name.value.trim() &&
    course.value &&
    ca.value !== null &&
    test.value !== null &&
    exam.value !== null
  );
});

const lastSaved = computed(() => {
  return results.value[results.value.length - 1];
});

function saveResult() {
  if (!canSave.value) return;
  store.upsertResult({
    matric: matric.value.trim(),
    name: name.value.trim(),
    course: course.value,
    ca: ca.value,
    test: test.value,
    exam: exam.value
  });
}
</script>

