import AsyncStorage from '@react-native-async-storage/async-storage';

//READ: Get data from storage and parse JSON
export const loadNotes = async (key) => {
  try {
    const jsonString = await AsyncStorage.getItem(key);
    if (jsonString !== null) {
      return JSON.parse(jsonString); // Convert JSON string → JS array
    }
    return []; // Empty if nothing saved yet
  } catch (error) {
    console.log('Error loading notes:', error);
    return [];
  }
};

// CREATE/UPDATE: Save data — stringify first!
export const saveNotes = async (key, notesArray) => {
  try {
    const jsonString = JSON.stringify(notesArray); // Convert JS array → JSON string
    await AsyncStorage.setItem(key, jsonString);
  } catch (error) {
    console.log('Error saving notes:', error);
  }
};

// Helper: CREATE new note object with unique ID
export const addNote = (notesArray, text) => {
  const newNote = {
    id: Date.now().toString(), // Unique ID using timestamp
    text: text,
    createdAt: new Date().toLocaleString()
  };
  return [...notesArray, newNote];
};

// Helper: UPDATE existing note
export const updateNote = (notesArray, noteId, newText) => {
  return notesArray.map(note =>
    note.id === noteId ? { ...note, text: newText } : note
  );
};

// Helper: DELETE note
export const deleteNote = (notesArray, noteId) => {
  return notesArray.filter(note => note.id !== noteId);
};

styles.js
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 25,
    textAlign: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 25,
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  saveBtn: {
    backgroundColor: '#2196F3',
    borderRadius: 10,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },
  saveBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  noteCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  noteContent: {
    marginBottom: 8,
  },
  noteText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
  },
  noteDate: {
    fontSize: 11,
    color: '#999',
  },
  noteActions: {
    flexDirection: 'row',
    gap: 10,
  },
  editBtn: {
    backgroundColor: '#FFC107',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  editText: {
    color: '#333',
    fontWeight: '600',
    fontSize: 13,
  },
  deleteBtn: {
    backgroundColor: '#f44336',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  deleteText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    fontSize: 16,
    marginTop: 60,
  },
});

