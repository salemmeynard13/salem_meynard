import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  Keyboard
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NoteItem from './NoteItem';
import styles from './styles';
import { loadNotes, saveNotes, addNote, updateNote, deleteNote } from './StorageService';

const STORAGE_KEY = '@notes_list';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [inputText, setInputText] = useState('');
  const [editingId, setEditingId] = useState(null);

  // READ: Load notes when app starts
  useEffect(() => {
    const fetchNotes = async () => {
      const saved = await loadNotes(STORAGE_KEY);
      if (saved) setNotes(saved);
    };
    fetchNotes();
  }, []);

  // Auto-save whenever notes change
  useEffect(() => {
    saveNotes(STORAGE_KEY, notes);
  }, [notes]);

  // CREATE or UPDATE
  const handleSave = async () => {
    if (!inputText.trim()) return;

    if (editingId) {
      setNotes(prev => updateNote(prev, editingId, inputText));
      setEditingId(null);
    } else {
      setNotes(prev => addNote(prev, inputText));
    }
    setInputText('');
    Keyboard.dismiss();
  };

  // Enter edit mode
  const startEdit = (item) => {
    setEditingId(item.id);
    setInputText(item.text);
  };

  // DELETE
  const handleDelete = (id) => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => setNotes(prev => deleteNote(prev, id))
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}> My Persistent Notes</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder={editingId ? 'Edit note...' : 'Enter a new note...'}
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>
            {editingId ? '✓ Update' : '+ Add'}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteItem
            item={item}
            isEditing={editingId === item.id}
            onEdit={() => startEdit(item)}
            onDelete={() => handleDelete(item.id)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No notes yet. Add one above!</Text>
        }
      />
    </View>
  );
}

