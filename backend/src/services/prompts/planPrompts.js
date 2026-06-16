export const buildPlanPrompt = (profile, nutritionTargets) => `
Generate a JSON object for a Vietnamese AI fitness app.

The JSON must match this frontend shape exactly:

{
  "workoutPlan": {
    "days": [
      {
        "id": "day-1",
        "day": "Buổi 1",
        "exercises": [
          {
            "id": "ex-1-1",
            "name": "Squat",
            "sets": 3,
            "reps": "10-12",
            "rest": "60s"
          }
        ]
      }
    ]
  },

  "nutritionPlan": {
    "meals": [
      {
        "id": "meal-1",
        "name": "Bữa sáng - Yến mạch và trứng",
        "calories": 450,
        "time": "07:00"
      }
    ]
  }
}

IMPORTANT:
- Return ONLY valid JSON.
- No markdown.
- No explanations.
- Every property name MUST use double quotes.
- No trailing commas.
- Create exactly ${profile.trainingDaysPerWeek} workout sessions.
- Sessions must be named:
  "Buổi 1", "Buổi 2", etc.
- Never use weekdays.
- Use ids like:
  day-1
  ex-1-1
  meal-1
- Meal time must use HH:mm.
- Maximum 5 exercises per session.
- Maximum 4 meals.

User profile:
- age: ${profile.age}
- gender: ${profile.gender}
- height: ${profile.height}
- weight: ${profile.weight}
- fitnessLevel: ${profile.fitnessLevel}
- trainingDaysPerWeek:
  ${profile.trainingDaysPerWeek}
- goals:
  ${
    Array.isArray(profile.goals)
      ? profile.goals.join(", ")
      : profile.goals
  }
- restrictions:
  ${profile.restrictions || "Khong co"}

Nutrition targets:
- dailyCalories:
  ${nutritionTargets.dailyCalories}

- protein:
  ${nutritionTargets.macros.protein}

- carbs:
  ${nutritionTargets.macros.carbs}

- fats:
  ${nutritionTargets.macros.fats}

Meal calorie targets:
- breakfast:
  ${nutritionTargets.mealCalories.breakfast}

- lunch:
  ${nutritionTargets.mealCalories.lunch}

- dinner:
  ${nutritionTargets.mealCalories.dinner}

- snack:
  ${nutritionTargets.mealCalories.snack}
`;
