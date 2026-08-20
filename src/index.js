import fs from "node:fs";
import { generateRoutine } from "./routineEngine.js";
import { buildProjection } from "./progressionProjection.js";
import { swapCandidates } from "./exerciseCatalog.js";

const input = JSON.parse(fs.readFileSync(new URL("../examples/sample-user-input.json", import.meta.url), "utf8"));
const routine = generateRoutine(input);
const projection = buildProjection(input.sampleLogs, { goalDate: input.exampleGoalDate });

console.log(JSON.stringify({
  routine,
  projection,
  swapExample: {
    from: "Cable Fly",
    candidates: swapCandidates("Cable Fly", input.availableExercises).map(ex => ex.name)
  }
}, null, 2));
