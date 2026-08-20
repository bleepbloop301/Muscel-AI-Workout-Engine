// Sanitized exercise catalog and swap rules inspired by Muscel.
// No user data, API keys, or production backend code is included.

export const EXERCISE_ACCESS_GROUPS = ["Chest", "Back", "Legs", "Arms", "Shoulders", "Core"];

export const EXERCISE_CATALOG = [
  { name: "Barbell Bench Press", group: "Chest", equipment: "barbell", muscles: ["mid chest"] },
  { name: "Dumbbell Incline Press", group: "Chest", equipment: "dumbbells", muscles: ["upper chest"] },
  { name: "Cable Fly", group: "Chest", equipment: "cable", muscles: ["mid chest"] },
  { name: "Dumbbell Flat Press", group: "Chest", equipment: "dumbbells", muscles: ["mid chest"] },
  { name: "Lat Pulldown", group: "Back", equipment: "machine", muscles: ["upper back"] },
  { name: "Seated Cable Row", group: "Back", equipment: "cable", muscles: ["mid back"] },
  { name: "Single-Arm Dumbbell Row", group: "Back", equipment: "dumbbells", muscles: ["mid back", "upper back"] },
  { name: "Barbell Squat", group: "Legs", equipment: "barbell", muscles: ["quads", "glutes"] },
  { name: "Romanian Deadlift", group: "Legs", equipment: "barbell", muscles: ["hamstrings", "glutes"] },
  { name: "Dumbbell Bulgarian Split Squat", group: "Legs", equipment: "dumbbells", muscles: ["quads", "glutes"] },
  { name: "Leg Press", group: "Legs", equipment: "machine", muscles: ["quads", "glutes"] },
  { name: "Dumbbell Shoulder Press", group: "Shoulders", equipment: "dumbbells", muscles: ["front delts"] },
  { name: "Dumbbell Lateral Raise", group: "Shoulders", equipment: "dumbbells", muscles: ["side delts"] },
  { name: "Cable Face Pull", group: "Shoulders", equipment: "cable", muscles: ["rear delts"] },
  { name: "Dumbbell Hammer Curl", group: "Arms", equipment: "dumbbells", muscles: ["biceps", "brachialis"] },
  { name: "Incline Dumbbell Curl", group: "Arms", equipment: "dumbbells", muscles: ["biceps"] },
  { name: "Tricep Pushdown", group: "Arms", equipment: "cable", muscles: ["triceps"] },
  { name: "Cable Crunch", group: "Core", equipment: "cable", muscles: ["abs"] },
  { name: "Machine Seated Crunch", group: "Core", equipment: "machine", muscles: ["abs"] }
];

export function normalizeExerciseName(name) {
  return String(name).toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();
}

export function sanitizeAvailableExercises(selectedNames = []) {
  const selected = new Set(selectedNames.map(normalizeExerciseName));
  return EXERCISE_CATALOG.filter(exercise => selected.has(normalizeExerciseName(exercise.name)));
}

export function swapCandidates(currentName, selectedNames = []) {
  const current = EXERCISE_CATALOG.find(ex => normalizeExerciseName(ex.name) === normalizeExerciseName(currentName));
  if (!current) return [];

  const selected = sanitizeAvailableExercises(selectedNames);
  const pool = selected.length ? selected : EXERCISE_CATALOG;
  const currentMuscles = new Set(current.muscles);

  return pool
    .filter(ex => normalizeExerciseName(ex.name) !== normalizeExerciseName(current.name))
    .filter(ex => ex.group === current.group)
    .filter(ex => ex.muscles.some(muscle => currentMuscles.has(muscle)))
    .sort((a, b) => {
      const overlapA = a.muscles.filter(m => currentMuscles.has(m)).length;
      const overlapB = b.muscles.filter(m => currentMuscles.has(m)).length;
      return overlapB - overlapA || a.name.localeCompare(b.name);
    });
}
