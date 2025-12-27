import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { CustomForm, FormField, saveForm } from '../utils/storage';

const FIELD_TYPES = ['Text', 'Number', 'Textarea', 'Date', 'Time'] as const;

export default function NewForm() {
  const router = useRouter();
  const [formName, setFormName] = useState('');
  const [fields, setFields] = useState<FormField[]>([]);
  const [currentField, setCurrentField] = useState<{
    label: string;
    type: typeof FIELD_TYPES[number];
    compulsory: boolean;
  }>({
    label: '',
    type: 'Text',
    compulsory: false,
  });

  const addField = () => {
    if (currentField.label.trim() === '') {
      Alert.alert('Validation Error', 'Please enter a field label');
      return;
    }

    const newField: FormField = {
      id: Date.now().toString(),
      label: currentField.label,
      type: currentField.type,
      compulsory: currentField.compulsory,
    };

    setFields([...fields, newField]);
    setCurrentField({ label: '', type: 'Text', compulsory: false });
  };

  const removeField = (fieldId: string) => {
    setFields(fields.filter((field) => field.id !== fieldId));
  };

  const saveFormHandler = async () => {
    if (formName.trim() === '') {
      Alert.alert('Validation Error', 'Please enter a form name');
      return;
    }

    if (fields.length === 0) {
      Alert.alert('Validation Error', 'Please add at least one field');
      return;
    }

    try {
      const newForm: CustomForm = {
        id: Date.now().toString(),
        name: formName,
        fields: fields,
        createdAt: Date.now(),
      };

      await saveForm(newForm);
      Alert.alert('Success', 'Form created successfully!', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save form');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Form</Text>
        <TouchableOpacity onPress={saveFormHandler}>
          <Text style={styles.saveButton}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Form Name Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Form Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter form name"
            value={formName}
            onChangeText={setFormName}
          />
        </View>

        {/* Add Field Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add Field</Text>

          <View style={styles.fieldBuilder}>
            <Text style={styles.label}>Label</Text>
            <TextInput
              style={styles.input}
              placeholder="Field label"
              value={currentField.label}
              onChangeText={(text) =>
                setCurrentField({ ...currentField, label: text })
              }
            />

            <Text style={styles.label}>Type</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={currentField.type}
                onValueChange={(value) =>
                  setCurrentField({ ...currentField, type: value })
                }
                style={styles.picker}
              >
                {FIELD_TYPES.map((type) => (
                  <Picker.Item key={type} label={type} value={type} />
                ))}
              </Picker>
            </View>

            <View style={styles.switchContainer}>
              <Text style={styles.label}>Compulsory</Text>
              <Switch
                value={currentField.compulsory}
                onValueChange={(value) =>
                  setCurrentField({ ...currentField, compulsory: value })
                }
                trackColor={{ false: '#ccc', true: '#4A90E2' }}
                thumbColor={currentField.compulsory ? '#fff' : '#f4f3f4'}
              />
            </View>

            <TouchableOpacity style={styles.addButton} onPress={addField}>
              <Ionicons name="add-circle" size={20} color="#fff" />
              <Text style={styles.addButtonText}>Add Field</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Fields List */}
        {fields.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Fields ({fields.length})
            </Text>
            {fields.map((field, index) => (
              <View key={field.id} style={styles.fieldItem}>
                <View style={styles.fieldItemContent}>
                  <Text style={styles.fieldNumber}>{index + 1}.</Text>
                  <View style={styles.fieldDetails}>
                    <Text style={styles.fieldLabel}>
                      {field.label}
                      {field.compulsory && (
                        <Text style={styles.required}> *</Text>
                      )}
                    </Text>
                    <Text style={styles.fieldType}>{field.type}</Text>
                  </View>
                </View>
                <TouchableOpacity onPress={() => removeField(field.id)}>
                  <Ionicons name="trash-outline" size={20} color="#E74C3C" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#4A90E2',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  saveButton: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  content: {
    flex: 1,
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 15,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  fieldBuilder: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 15,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  picker: {
    height: 50,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#27AE60',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  fieldItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#fafafa',
  },
  fieldItemContent: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
  },
  fieldNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
    marginRight: 10,
  },
  fieldDetails: {
    flex: 1,
  },
  fieldLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  fieldType: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  required: {
    color: '#E74C3C',
    fontWeight: 'bold',
  },
});
