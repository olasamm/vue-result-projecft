import { defineStore } from 'pinia';

function computeFinalAndGrade(ca, test, exam) {
  const caNum = Number(ca) || 0;
  const testNum = Number(test) || 0;
  const examNum = Number(exam) || 0;

  // Example formula: CA 30% + Test 20% + Exam 50%
  const finalScore = Math.round(caNum * 0.3 + testNum * 0.2 + examNum * 0.5);

  let grade = 'F';
  if (finalScore >= 70) grade = 'A';
  else if (finalScore >= 60) grade = 'B';
  else if (finalScore >= 50) grade = 'C';
  else if (finalScore >= 45) grade = 'D';
  else if (finalScore >= 40) grade = 'E';

  return { finalScore, grade };
}

export const useResultStore = defineStore('results', {
  state: () => ({
    results: [] // { id, matric, name, course, ca, test, exam, finalScore, grade, approved }
  }),
  getters: {
    approvedResultsByMatric: (state) => {
      return (matric) =>
        state.results.filter(
          (r) => r.matric.toLowerCase() === matric.toLowerCase() && r.approved
        );
    }
  },
  actions: {
    upsertResult(payload) {
      const { finalScore, grade } = computeFinalAndGrade(
        payload.ca,
        payload.test,
        payload.exam
      );

      const existingIndex = this.results.findIndex(
        (r) => r.matric === payload.matric && r.course === payload.course
      );

      const base = {
        ...payload,
        finalScore,
        grade
      };

      if (existingIndex >= 0) {
        this.results[existingIndex] = {
          ...this.results[existingIndex],
          ...base,
          approved: false // needs re‑approval after changes
        };
      } else {
        this.results.push({
          id:
            globalThis.crypto && typeof globalThis.crypto.randomUUID === 'function'
              ? globalThis.crypto.randomUUID()
              : String(Date.now()),
          approved: false,
          ...base
        });
      }
    },
    approveResult(id) {
      const rec = this.results.find((r) => r.id === id);
      if (rec) {
        rec.approved = true;
      }
    }
  }
});



