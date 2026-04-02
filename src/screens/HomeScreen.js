import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, useColorScheme, ScrollView, TouchableOpacity } from 'react-native';
import { getHabits, getCompletionsForMonth, toggleCompletion } from '../services/storage';
import { buildMonthDays, completionsMap, computeMonthSummary } from '../utils/stats';
import { HabitStatus } from '../models/habit';

export default function HomeScreen() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const [habits, setHabits] = useState([]);
    const [days, setDays] = useState([]);
    const [completions, setCompletions] = useState([]);

    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;

    useEffect(() => {
        (async () => {
            const [h, comps] = await Promise.all([
                getHabits(),
                getCompletionsForMonth(year, month),
            ]);
            setHabits(h);
            setCompletions(comps);
            setDays(buildMonthDays(year, month));
        })();
    }, [year, month]);

    const map = completionsMap(completions);
    const summary = computeMonthSummary(habits, days, completions);

    const handleToggle = async (habitId, dateIso) => {
        // Zapis do storage
        await toggleCompletion(habitId, dateIso);
        // Zawsze wczytujemy świeże dane dla całego miesiąca,
        // żeby stan siatki był spójny.
        const refreshed = await getCompletionsForMonth(year, month);
        setCompletions(refreshed);
    };

    const renderCell = (habitId, dateIso) => {
        const key = `${habitId}-${dateIso}`;
        const status = map.get(key) || HabitStatus.NONE;
        const isDone = status === HabitStatus.DONE;

        return (
            <TouchableOpacity
                key={dateIso}
                style={[styles.cell, isDone && styles.cellDone]}
                onPress={() => handleToggle(habitId, dateIso)}
            >
                {isDone && <Text style={styles.cellCheck}>✓</Text>}
            </TouchableOpacity>
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: isDark ? '#050816' : '#f9fafb' }]}>
            <Text style={[styles.title, { color: isDark ? '#e5e7eb' : '#111827' }]}>Monthly Habit Tracker</Text>

            <ScrollView horizontal style={styles.gridWrapper} contentContainerStyle={{ paddingBottom: 8 }}>
                <View>
                    <View style={styles.headerRow}>
                        <View style={[styles.habitCol, styles.headerCell]}>
                            <Text style={styles.headerText}>Habit</Text>
                        </View>
                        {days.map((d) => (
                            <View key={d.iso} style={[styles.dayHeader, styles.headerCell]}>
                                <Text style={styles.dayText}>{d.day}</Text>
                            </View>
                        ))}
                    </View>

                    {habits.map((habit) => (
                        <View key={habit.id} style={styles.row}>
                            <View style={styles.habitCol}>
                                <View style={[styles.colorDot, { backgroundColor: habit.color }]} />
                                <Text numberOfLines={1} style={styles.habitName}>
                                    {habit.name}
                                </Text>
                            </View>
                            {days.map((d) => renderCell(habit.id, d.iso))}
                        </View>
                    ))}
                </View>
            </ScrollView>

            <View style={styles.resultsBox}>
                <Text style={styles.resultsTitle}>RESULTS</Text>
                <Text style={styles.resultsLine}>Tasks Completed: {summary.completed}</Text>
                <Text style={styles.resultsLine}>Tasks Incompleted: {summary.incompleted}</Text>
                <Text style={styles.resultsLine}>%: {summary.percent}%</Text>
                <Text style={styles.legend}>Tapnij w pole, aby je odhaczyć / odznaczyć.</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    gridWrapper: {
        flexGrow: 0,
    },
    headerRow: {
        flexDirection: 'row',
    },
    headerCell: {
        borderBottomWidth: 1,
        borderColor: '#e5e7eb',
    },
    headerText: {
        fontWeight: '600',
    },
    dayHeader: {
        width: 32,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 4,
    },
    dayText: {
        fontSize: 12,
        color: '#6b7280',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: 32,
    },
    habitCol: {
        flexDirection: 'row',
        alignItems: 'center',
        width: 140,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRightWidth: 1,
        borderColor: '#e5e7eb',
    },
    habitName: {
        flex: 1,
        fontSize: 14,
    },
    colorDot: {
        width: 10,
        height: 10,
        borderRadius: 999,
        marginRight: 8,
    },
    cell: {
        width: 24,
        height: 24,
        marginHorizontal: 4,
        marginVertical: 4,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cellDone: {
        backgroundColor: '#22c55e',
        borderColor: '#16a34a',
    },
    cellCheck: {
        color: '#f9fafb',
        fontSize: 14,
        fontWeight: 'bold',
    },
    resultsBox: {
        marginTop: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderTopWidth: 1,
        borderColor: '#e5e7eb',
    },
    resultsTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    resultsLine: {
        fontSize: 14,
        color: '#4b5563',
    },
    legend: {
        marginTop: 4,
        fontSize: 12,
        color: '#9ca3af',
    },
});


