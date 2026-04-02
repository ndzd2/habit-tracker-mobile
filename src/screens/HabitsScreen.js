import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from 'react-native';
import { getHabits, saveHabits } from '../services/storage';

export default function HabitsScreen() {
    const [habits, setHabits] = useState([]);
    const [name, setName] = useState('');

    useEffect(() => {
        (async () => {
            const data = await getHabits();
            setHabits(data);
        })();
    }, []);

    const addHabit = async () => {
        if (!name.trim()) return;
        const newHabit = {
            id: Date.now().toString(),
            name: name.trim(),
            color: '#34d399',
            activeDays: [0, 1, 2, 3, 4, 5, 6],
        };
        const updated = [...habits, newHabit];
        setHabits(updated);
        setName('');
        await saveHabits(updated);
    };

    const removeHabit = async (id) => {
        const updated = habits.filter((h) => h.id !== id);
        setHabits(updated);
        await saveHabits(updated);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Twoje nawyki</Text>

            <View style={styles.inputRow}>
                <TextInput
                    style={styles.input}
                    placeholder="Nowy nawyk (np. Wake up early)"
                    value={name}
                    onChangeText={setName}
                />
                <TouchableOpacity style={styles.addButton} onPress={addHabit}>
                    <Text style={styles.addButtonText}>Dodaj</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={habits}
                keyExtractor={(item) => item.id}
                contentContainerStyle={habits.length === 0 && { flex: 1, justifyContent: 'center' }}
                renderItem={({ item }) => (
                    <View style={styles.habitRow}>
                        <View style={[styles.colorDot, { backgroundColor: item.color }]} />
                        <Text style={styles.habitName}>{item.name}</Text>
                        <TouchableOpacity onPress={() => removeHabit(item.id)}>
                            <Text style={styles.removeText}>Usuń</Text>
                        </TouchableOpacity>
                    </View>
                )}
                ListEmptyComponent={<Text style={styles.emptyText}>Brak nawyków. Dodaj pierwszy nawyk powyżej.</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#d1d5db',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        marginRight: 8,
    },
    addButton: {
        backgroundColor: '#22c55e',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 8,
    },
    addButtonText: {
        color: '#fff',
        fontWeight: '600',
    },
    habitRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
    },
    colorDot: {
        width: 12,
        height: 12,
        borderRadius: 999,
        marginRight: 12,
    },
    habitName: {
        flex: 1,
        fontSize: 16,
    },
    removeText: {
        color: '#ef4444',
        fontWeight: '500',
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 32,
        color: '#6b7280',
    },
});
