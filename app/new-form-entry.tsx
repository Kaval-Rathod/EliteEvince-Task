import { Ionicons } from '@expo/vector-icons';
// @ts-ignore
import DateTimePicker from '@react-native-community/datetimepicker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { CustomForm, FormDataEntry, FormField, getFormById, saveFormDataEntry } from '../utils/storage';

export default function NewFormEntry() {
  const router = useRouter();
  const { formId } = useLocalSearchParams<{ formId: string }>();
  const [form, setForm] = useState<CustomForm | null>(null);
  const [formData, setFormData] = useState<{ [fieldId: string]: string }>({});
  const [errors, setErrors] = useState<{ [fieldId: string]: string }>({});
  const [showDatePicker, setShowDatePicker] = useState<string | null>(null);
  const [showTimePicker, setShowTimePicker] = useState<string | null>(null);

  useEffect(() => {
    loadForm();
  }, [formId]);

  const loadForm = async () => {
    if (!formId) return;
    const formData = await getFormById(formId);
    setForm(formData);
  };

  const validateField = (field: FormField, value: string): string | null => {
    if (field.compulsory && (!value || value.trim() === '')) {
      return `${field.label} is required`;
    }

    if (value && field.type === 'Number') {
      if (isNaN(Number(value))) {
        return `${field.label} must be a valid number`;
      }
    }

    return null;
  };

  const validateForm = (): boolean => {
    if (!form) return false;

    const newErrors: { [fieldId: string]: string } = {};
    let isValid = true;

    form.fields.forEach((field) => {
      const error = validateField(field, formData[field.id] || '');
      if (error) {
        newErrors[field.id] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleFieldChange = (fieldId: string, value: string, field: FormField) => {
    setFormData({ ...formData, [fieldId]: value });
    
    // Clear error when user types
    if (errors[fieldId]) {
      setErrors({ ...errors, [fieldId]: '' });
    }
  };

  const handleDateChange = (fieldId: string, event: any, selectedDate?: Date) => {
    setShowDatePicker(null);
    if (selectedDate) {
      const dateString = selectedDate.toLocaleDateString();
      setFormData({ ...formData, [fieldId]: dateString });
    }
  };

  const handleTimeChange = (fieldId: string, event: any, selectedTime?: Date) => {
    setShowTimePicker(null);
    if (selectedTime) {
      const timeString = selectedTime.toLocaleTimeString();
      setFormData({ ...formData, [fieldId]: timeString });
    }
  };

  const saveEntry = async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fix the errors before submitting');
      return;
    }

    if (!formId) return;

    try {
      const entry: FormDataEntry = {
        id: Date.now().toString(),
        formId: formId,
        data: formData,
        createdAt: Date.now(),
      };

      await saveFormDataEntry(formId, entry);
      Alert.alert('Success', 'Data saved successfully!', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save data');
    }
  };

  const renderField = (field: FormField) => {
    const value = formData[field.id] || '';
    const error = errors[field.id];

    switch (field.type) {
      case 'Text':
        return (
          <View key={field.id} style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>
              {field.label}
              {field.compulsory && <Text style={styles.required}> *</Text>}
            </Text>
            <TextInput
              style={[styles.input, error && styles.inputError]}
              placeholder={`Enter ${field.label.toLowerCase()}`}
              value={value}
              onChangeText={(text) => handleFieldChange(field.id, text, field)}
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );

      case 'Number':
        return (
          <View key={field.id} style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>
              {field.label}
              {field.compulsory && <Text style={styles.required}> *</Text>}
            </Text>
            <TextInput
              style={[styles.input, error && styles.inputError]}
              placeholder={`Enter ${field.label.toLowerCase()}`}
              value={value}
              onChangeText={(text) => handleFieldChange(field.id, text, field)}
              keyboardType="numeric"
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );

      case 'Textarea':
        return (
          <View key={field.id} style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>
              {field.label}
              {field.compulsory && <Text style={styles.required}> *</Text>}
            </Text>
            <TextInput
              style={[styles.textarea, error && styles.inputError]}
              placeholder={`Enter ${field.label.toLowerCase()}`}
              value={value}
              onChangeText={(text) => handleFieldChange(field.id, text, field)}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );

      case 'Date':
        return (
          <View key={field.id} style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>
              {field.label}
              {field.compulsory && <Text style={styles.required}> *</Text>}
            </Text>
            <TouchableOpacity
              style={[styles.dateTimeButton, error && styles.inputError]}
              onPress={() => setShowDatePicker(field.id)}
            >
              <Ionicons name="calendar-outline" size={20} color="#666" />
              <Text style={[styles.dateTimeText, !value && styles.placeholder]}>
                {value || `Select ${field.label.toLowerCase()}`}
              </Text>
            </TouchableOpacity>
            {showDatePicker === field.id && (
              <DateTimePicker
                value={value ? new Date(value) : new Date()}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={(event: any, date?: Date) => handleDateChange(field.id, event, date)}
              />
            )}
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );

      case 'Time':
        return (
          <View key={field.id} style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>
              {field.label}
              {field.compulsory && <Text style={styles.required}> *</Text>}
            </Text>
            <TouchableOpacity
              style={[styles.dateTimeButton, error && styles.inputError]}
              onPress={() => setShowTimePicker(field.id)}
            >
              <Ionicons name="time-outline" size={20} color="#666" />
              <Text style={[styles.dateTimeText, !value && styles.placeholder]}>
                {value || `Select ${field.label.toLowerCase()}`}
              </Text>
            </TouchableOpacity>
            {showTimePicker === field.id && (
              <DateTimePicker
                value={value ? new Date(`2000-01-01 ${value}`) : new Date()}
                mode="time"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={(event: any, time?: Date) => handleTimeChange(field.id, event, time)}
              />
            )}
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>
        );

      default:
        return null;
    }
  };

  if (!form) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Loading...</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.loadingContainer}>
          <Text>Loading form...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {form.name}
        </Text>
        <TouchableOpacity onPress={saveEntry}>
          <Text style={styles.saveButton}>Save</Text>
        </TouchableOpacity>
      </View>

      {/* Form Fields */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Fill in the details</Text>
          <Text style={styles.sectionSubtitle}>
            Fields marked with * are required
          </Text>

          {form.fields.map((field) => renderField(field))}

          <TouchableOpacity style={styles.submitButton} onPress={saveEntry}>
            <Ionicons name="checkmark-circle" size={20} color="#fff" />
            <Text style={styles.submitButtonText}>Submit</Text>
          </TouchableOpacity>
        </View>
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
    flex: 1,
    textAlign: 'center',
  },
  saveButton: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  formSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  required: {
    color: '#E74C3C',
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  textarea: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    minHeight: 100,
  },
  inputError: {
    borderColor: '#E74C3C',
  },
  errorText: {
    color: '#E74C3C',
    fontSize: 12,
    marginTop: 4,
  },
  dateTimeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
    gap: 10,
  },
  dateTimeText: {
    fontSize: 16,
    color: '#333',
  },
  placeholder: {
    color: '#999',
  },
  submitButton: {
    flexDirection: 'row',
    backgroundColor: '#27AE60',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    gap: 8,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
