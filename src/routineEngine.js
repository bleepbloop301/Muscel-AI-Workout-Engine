import { EXERCISE_ACCESS_GROUPS, sanitizeAvailableExercises } from "./exerciseCatalog.js";

const GOAL_SETTINGS = {
  strength: { sets: 3, reps: [3, 6], restSeconds: 150, intensity: 0.86 },
  hypertrophy: { sets: 3, reps: [8, 12], restSeconds: 90, intensity: 0.72 },
  endurance: { sets: 2, reps: [15, 20], restSeconds: 60, intensity: 0.56 }
};

export function epleyOneRepMax(weight, reps) {
  return Number((weight * (1 + reps / 30)).toFixed(1));
}

export function estimateStartingOneRm({ bodyweightLbs, experienceLevel, goal }, exercise) {
  const groupMultiplier = {
    Chest: 0.95,
    Back: 1.05,
    Legs: 1.45,
    Arms: 0.42,
    Shoulders: 0.55,
    Core: 0.35
  }[exercise.group] ?? 0.75;
  const experienceMultiplier = 0.72 + Number(experienceLevel ?? 2.5) * 0.08;
  const goalMultiplier = goal === "strength" ? 1.05 : goal === "endurance" ? 0.92 : 1;
  return Math.max(25, Math.round(bodyweightLbs * groupMultiplier * experienceMultiplier * goalMultiplier / 5) * 5);
}

function chooseTrainingDays(freeTimeByDay) {
  return Object.entries(freeTimeByDay)
    .filter(([, minutes]) => Number(minutes) >= 30)
    .sort((a, b) => Number(b[1]) - Number(a[1]))
    .map(([day]) => day);
}

function prescriptionFromOneRm(oneRm, goal) {
  const settings = GOAL_SETTINGS[goal] ?? GOAL_SETTINGS.hypertrophy;
  const reps = Math.round((settings.reps[0] + settings.reps[1]) / 2);
  const realisticWeight = Math.max(5, Math.round((oneRm * settings.intensity) / 5) * 5);
  const conservativeWeight = Math.max(5, realisticWeight - 10);
  const reachWeight = realisticWeight + 10;
  return {
    conservative: { weight: conservativeWeight, reps },
    realistic: { weight: realisticWeight, reps },
    reach: { weight: reachWeight, reps },
    restSeconds: settings.restSeconds
  };
}

export function generateRoutine(userInput) {
  const selectedExercises = sanitizeAvailableExercises(userInput.availableExercises);
  if (!selectedExercises.length) {
    throw new Error("At least one available exercise is required.");
  }

  const trainingDays = chooseTrainingDays(userInput.freeTimeByDay);
  if (trainingDays.length < 2) {
    throw new Error("At least two available training days are required.");
  }

  const byGroup = new Map(EXERCISE_ACCESS_GROUPS.map(group => [group, []]));
  for (const exercise of selectedExercises) {
    if (byGroup.has(exercise.group)) byGroup.get(exercise.group).push(exercise);
  }

  const schedule = trainingDays.map((day, dayIndex) => ({ day, sets: [] }));
  let cursor = 0;
  const oneRms = {};

  for (const group of EXERCISE_ACCESS_GROUPS) {
    const options = byGroup.get(group) ?? [];
    if (!options.length) continue;

    const exercise = options[0];
    const oneRm = estimateStartingOneRm(userInput, exercise);
    oneRms[exercise.name] = oneRm;
    const prescription = prescriptionFromOneRm(oneRm, userInput.goal);
    const settings = GOAL_SETTINGS[userInput.goal] ?? GOAL_SETTINGS.hypertrophy;
    const targetDay = schedule[cursor % schedule.length];

    for (let setNumber = 1; setNumber <= settings.sets; setNumber++) {
      targetDay.sets.push({
        id: `${targetDay.day}-${exercise.name}-${setNumber}`.replace(/\s+/g, "-"),
        exercise: exercise.name,
        group,
        setNumber,
        ...prescription
      });
    }
    cursor += 1;
  }

  return {
    goal: userInput.goal,
    generatedAt: new Date().toISOString(),
    trainingDays: schedule,
    oneRms,
    notes: [
      "Sanitized deterministic sample. Production Muscel uses additional validation and ML/AI layers.",
      "Unavailable muscle groups are skipped rather than forcing exercises the user cannot perform."
    ]
  };
}
