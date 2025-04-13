import { View, Text, TextInput, Pressable, StyleSheet, Alert, Platform, KeyboardAvoidingView } from 'react-native';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';

const CreateSession = () => {
    const [sessionName, setSessionName] = useState('');
    const [date, setDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);

    const router = useRouter();

    const handleCreateSession = () => {
        if (!sessionName || !date) {
            Alert.alert('Missing Info', 'Please fill in all fields.');
            return;
        }

        router.push({
            pathname: '/(tabs)',
            params: {
                sessionName,
                date: date.toISOString()
            },
        });
    };

    const formatDate = (date: Date): string =>
        date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

    const formatTime = (date: Date): string =>
        date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });

    const showDatepickerHandler = () => {
        setShowTimePicker(false);
        setShowDatePicker(true);
    };

    const showTimepickerHandler = () => {
        setShowDatePicker(false);
        setShowTimePicker(true);
    };

    const onDateChange = (event: any, selectedDate?: Date) => { // Type for event and make selectedDate optional
        setShowDatePicker(false);
        if (selectedDate) {
            setDate(selectedDate);
        }
    };

    const onTimeChange = (event: any, selectedDate?: Date) => { // Type for event and make selectedDate optional
        setShowTimePicker(false);
        if (selectedDate) {
            setDate(selectedDate);
        }
    };

    return (
            <View style={styles.container}>
                <Text style={styles.heading}>Create a New Session</Text>

                <TextInput
                    placeholder="Session name (e.g. Justin's Farewell)"
                    value={sessionName}
                    onChangeText={setSessionName}
                    style={styles.input}
                />

                <Text style={styles.label}>Pick a date</Text>
                <Pressable style={styles.pickerButton} onPress={showDatepickerHandler}>
                    <Text>{formatDate(date)}</Text>
                </Pressable>

                <Text style={styles.label}>Pick a time</Text>
                <Pressable style={styles.pickerButton} onPress={showTimepickerHandler}>
                    <Text>{formatTime(date)}</Text>
                </Pressable>

                {showDatePicker && (
                    <DateTimePicker
                        value={date}
                        mode="date"
                        display={Platform.OS === 'ios' ? 'inline' : 'default'}
                        onChange={onDateChange}
                    />
                )}

                {showTimePicker && (
                    <DateTimePicker
                        value={date}
                        mode="time"
                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                        onChange={onTimeChange}
                    />
                )}

                <Pressable style={styles.button} onPress={handleCreateSession}>
                    <Text style={styles.buttonText}>Create Session</Text>
                </Pressable>
            </View>
    );
};

export default CreateSession;

const styles = StyleSheet.create({
    container: {
        padding: 20,
        marginTop: 40,
    },
    heading: {
        fontSize: 22,
        fontWeight: '600',
        marginBottom: 20,
    },
    input: {
        backgroundColor: '#f2f2f2',
        padding: 12,
        borderRadius: 10,
        marginBottom: 20,
    },
    label: {
        fontWeight: '500',
        marginBottom: 5,
        marginLeft: 5,
    },
    pickerButton: {
        backgroundColor: '#f2f2f2',
        padding: 12,
        borderRadius: 10,
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#328E6E',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
});