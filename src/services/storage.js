import AsyncStorage from '@react-native-async-storage/async-storage';
import { HabitStatus } from '../models/habit';

const HABITS_KEY = 'habits:v1';
const COMPLETIONS_KEY = 'habitCompletions:v1';

export async function getHabits() {
    const json = await AsyncStorage.getItem(HABITS_KEY);
    return json ? JSON.parse(json) : [];
}

export async function saveHabits(habits) {
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
}

export async function getCompletionsForMonth(year, month) {
    const json = await AsyncStorage.getItem(COMPLETIONS_KEY);
    if (!json) return [];
    const all = JSON.parse(json);
    const monthPrefix = `${year}-${String(month).padStart(2, '0')}-`;
    return all.filter((c) => c.date.startsWith(monthPrefix));
}

export async function toggleCompletion(habitId, dateIso) {
    const json = await AsyncStorage.getItem(COMPLETIONS_KEY);
    const all = json ? JSON.parse(json) : [];
    const index = all.findIndex((c) => c.habitId === habitId && c.date === dateIso);

    if (index === -1) {
        all.push({ habitId, date: dateIso, status: HabitStatus.DONE });
    } else {
        // Drugie kliknięcie usuwa wpis (wraca do stanu pustego).
        all.splice(index, 1);
    }

    await AsyncStorage.setItem(COMPLETIONS_KEY, JSON.stringify(all));
    return all;
}
