import { HabitStatus } from '../models/habit';

export function buildMonthDays(year, month) {
    const days = [];
    const daysInMonth = new Date(year, month, 0).getDate();

    for (let day = 1; day <= daysInMonth; day += 1) {
        const dateObj = new Date(year, month - 1, day);
        const iso = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        days.push({
            day,
            iso,
            weekday: dateObj.getDay(),
        });
    }

    return days;
}

export function completionsMap(completions) {
    const map = new Map();
    for (const c of completions) {
        map.set(`${c.habitId}-${c.date}`, c.status);
    }
    return map;
}

export function computeMonthSummary(habits, days, completions) {
    const totalPossible = habits.length * days.length;
    let done = 0;

    for (const c of completions) {
        if (c.status === HabitStatus.DONE) done += 1;
    }

    const completed = done;
    const incompleted = totalPossible - done;
    const percent = totalPossible === 0 ? 0 : (completed / totalPossible) * 100;

    return {
        completed,
        incompleted,
        percent: Number(percent.toFixed(2)),
    };
}
