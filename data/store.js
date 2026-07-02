let habits = [];

export function listAllHabit() {
  return habits;
}

export function fetchHabitById(id) {
  return habits.find((habit) => habit.id === id);
}

export function createHabit({ name, description = "", frequency = "daily" }) {
  const habit = {
    id: crypto.randomUUID(),
    name,
    description,
    frequency,
    createdAt: new Date().toISOString(),
  };
  habits.push(habit);
}

export function updateHabit(id, userData) {
  const habit = fetchHabitById(id);
  if (!habit) return null;
  const { name, description, frequency } = userData;
  if (name !== undefined) habit.name = name;
  if (description !== undefined) habit.description = description;
  if (frequency !== undefined) habit.frequency = frequency;
  return habit;
}

export function deleteHabit(id) {
  const index = habits.findIndex((habit) => habit.id === id);
  if (index === -1) return false;
  habits.splice(index, 1);
  return true;
}

export function _resetStore() {
  habits = [];
}
