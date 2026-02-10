import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'TASKS';

export async function saveTasks(tasks) {
  await AsyncStorage.setItem(KEY, JSON.stringify(tasks));
}

export async function loadTasks() {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}

