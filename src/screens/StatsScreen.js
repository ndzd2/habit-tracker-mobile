import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatsScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Statystyki</Text>
            <Text style={styles.subtitle}>Serie dni i procent wykonania</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    subtitle: {
        marginTop: 8,
        fontSize: 16,
        color: '#666',
    },
});
