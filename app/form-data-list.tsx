import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    FlatList,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { CustomForm, FormDataEntry, getFormById, getFormDataEntries } from '../utils/storage';

export default function FormDataList() {
  const router = useRouter();
  const { formId } = useLocalSearchParams<{ formId: string }>();
  const [form, setForm] = useState<CustomForm | null>(null);
  const [dataEntries, setDataEntries] = useState<FormDataEntry[]>([]);

  useFocusEffect(
    React.useCallback(() => {
      loadFormData();
    }, [formId])
  );

  const loadFormData = async () => {
    if (!formId) return;
    
    const formData = await getFormById(formId);
    setForm(formData);

    const entries = await getFormDataEntries(formId);
    setDataEntries(entries);
  };

  const navigateToNewEntry = () => {
    if (!formId) return;
    router.push({
      pathname: '/new-form-entry',
      params: { formId },
    });
  };

  const viewEntryDetails = (entry: FormDataEntry) => {
    if (!form) return;

    const entryDetails = form.fields
      .map((field) => {
        const value = entry.data[field.id] || 'N/A';
        return `${field.label}: ${value}`;
      })
      .join('\n');

    Alert.alert(
      'Entry Details',
      `${entryDetails}\n\nCreated: ${new Date(entry.createdAt).toLocaleString()}`,
      [{ text: 'OK' }]
    );
  };

  const renderDataEntry = ({ item, index }: { item: FormDataEntry; index: number }) => (
    <TouchableOpacity
      style={styles.entryCard}
      onPress={() => viewEntryDetails(item)}
    >
      <View style={styles.entryHeader}>
        <View style={styles.entryNumber}>
          <Text style={styles.entryNumberText}>{index + 1}</Text>
        </View>
        <View style={styles.entryContent}>
          <Text style={styles.entryDate}>
            {new Date(item.createdAt).toLocaleDateString()} at{' '}
            {new Date(item.createdAt).toLocaleTimeString()}
          </Text>
          <View style={styles.entryPreview}>
            {form?.fields.slice(0, 2).map((field) => (
              <Text key={field.id} style={styles.entryPreviewText} numberOfLines={1}>
                {field.label}: {item.data[field.id] || 'N/A'}
              </Text>
            ))}
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#999" />
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="clipboard-outline" size={80} color="#ccc" />
      <Text style={styles.emptyStateTitle}>No Data Entries</Text>
      <Text style={styles.emptyStateText}>
        Add your first data entry by tapping the + button below
      </Text>
    </View>
  );

  if (!form) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Loading...</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.loadingContainer}>
          <Text>Loading form data...</Text>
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
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {form.name}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Form Info */}
      <View style={styles.formInfo}>
        <View style={styles.infoItem}>
          <Ionicons name="list-outline" size={20} color="#4A90E2" />
          <Text style={styles.infoText}>{form.fields.length} fields</Text>
        </View>
        <View style={styles.infoItem}>
          <Ionicons name="document-text-outline" size={20} color="#4A90E2" />
          <Text style={styles.infoText}>{dataEntries.length} entries</Text>
        </View>
      </View>

      {/* Data Entries List */}
      <FlatList
        data={dataEntries}
        renderItem={renderDataEntry}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContainer,
          dataEntries.length === 0 && styles.listContainerEmpty,
        ]}
        ListEmptyComponent={renderEmptyState}
      />

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab} onPress={navigateToNewEntry}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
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
  formInfo: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    gap: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  listContainer: {
    padding: 15,
  },
  listContainerEmpty: {
    flex: 1,
    justifyContent: 'center',
  },
  entryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  entryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  entryNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  entryNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  entryContent: {
    flex: 1,
  },
  entryDate: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  entryPreview: {
    gap: 2,
  },
  entryPreviewText: {
    fontSize: 14,
    color: '#333',
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#999',
    marginTop: 20,
    marginBottom: 10,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});
