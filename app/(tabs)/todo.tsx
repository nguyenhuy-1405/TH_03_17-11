import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

interface Todo {
  id: string;
  title: string;
}

export default function TodoScreen() {
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState<Todo[]>([]);
  const [error, setError] = useState('');

  function addTask() {
    if (input.trim() === '') {
      setError('Vui lòng nhập công việc');
      return;
    }

    const newTask: Todo = {
      id: Date.now().toString(),
      title: input,
    };

    setTasks([...tasks, newTask]);
    setInput('');
    setError('');
  }

  function deleteTask(id: string) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">App To-Do</ThemedText>
      <ThemedText style={styles.countText}>Tổng số công việc: {tasks.length}</ThemedText>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập công việc…"
          value={input}
          onChangeText={setInput}
          returnKeyType="done"
        />
        <Button title="Thêm việc" onPress={addTask} />
      </View>

      {error !== '' && <ThemedText style={styles.error}>{error}</ThemedText>}

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.taskItem}
            onPress={() => deleteTask(item.id)}
          >
            <ThemedText style={styles.taskText}>{item.title}</ThemedText>
            <ThemedText style={styles.taskHint}>(Nhấn để xoá)</ThemedText>
          </TouchableOpacity>
        )}
        scrollEnabled={false}
        style={styles.listContainer}
      />

      {tasks.length === 0 && (
        <ThemedText style={styles.emptyText}>Chưa có công việc nào</ThemedText>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
    gap: 12,
  },
  inputContainer: {
    gap: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 6,
    fontSize: 16,
    backgroundColor: 'transparent',
  },
  error: {
    color: '#ff6b6b',
    fontSize: 14,
  },
  listContainer: {
    marginTop: 12,
  },
  taskItem: {
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 6,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskText: {
    fontSize: 16,
    flex: 1,
  },
  taskHint: {
    fontSize: 12,
    opacity: 0.5,
  },
  emptyText: {
    textAlign: 'center',
    opacity: 0.6,
    marginTop: 20,
  },
  countText: {
    fontSize: 16,
    opacity: 0.7,
    marginBottom: 8,
  },
});
