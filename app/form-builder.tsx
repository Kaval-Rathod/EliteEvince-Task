import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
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
import { CustomForm, getAllForms } from '../utils/storage';

export default function FormBuilder() {
  const router = useRouter();
  const [forms, setForms] = useState<CustomForm[]>([]);

  useFocusEffect(
    React.useCallback(() => {
      loadForms();
    }, [])
  );

  const loadForms = async () => {
    const allForms = await getAllForms();
    setForms(allForms);
  };

  const navigateToNewForm = () => {
    router.push('/new-form');
  };

  const viewFormDetails = (form: CustomForm) => {
    Alert.alert(
      form.name,
      `Fields: ${form.fields.length}\n\n${form.fields
        .map(
          (field, index) =>
            `${index + 1}. ${field.label} (${field.type})${
              field.compulsory ? ' *' : ''
            }`
        )
        .join('\n')}`,
      [{ text: 'OK' }]
    );
  };

  const renderFormItem = ({ item }: { item: CustomForm }) => (
    <TouchableOpacity
      style={styles.formCard}
      onPress={() => viewFormDetails(item)}
    >
      <View style={styles.formCardHeader}>
        <Ionicons name="document-text" size={24} color="#4A90E2" />
        <Text style={styles.formTitle}>{item.name}</Text>
      </View>
      <View style={styles.formCardBody}>
        <View style={styles.formInfo}>
          <Ionicons name="list-outline" size={16} color="#666" />
          <Text style={styles.formInfoText}>{item.fields.length} fields</Text>
        </View>
        <View style={styles.formInfo}>
          <Ionicons name="calendar-outline" size={16} color="#666" />
          <Text style={styles.formInfoText}>
            {new Date(item.createdAt).toLocaleDateString()}
          </Text>
        </View>
      </View>
      <View style={styles.formCardFooter}>
        <Text style={styles.tapToView}>Tap to view details</Text>
        <Ionicons name="chevron-forward" size={20} color="#999" />
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="folder-open-outline" size={80} color="#ccc" />
      <Text style={styles.emptyStateTitle}>No Forms Yet</Text>
      <Text style={styles.emptyStateText}>
        Create your first custom form by tapping the + button below
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Form Builder</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Forms List */}
      <FlatList
        data={forms}
        renderItem={renderFormItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContainer,
          forms.length === 0 && styles.listContainerEmpty,
        ]}
        ListEmptyComponent={renderEmptyState}
      />

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab} onPress={navigateToNewForm}>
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
  },
  listContainer: {
    padding: 15,
  },
  listContainerEmpty: {
    flex: 1,
    justifyContent: 'center',
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  formCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
    flex: 1,
  },
  formCardBody: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 10,
  },
  formInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  formInfoText: {
    fontSize: 14,
    color: '#666',
  },
  formCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  tapToView: {
    fontSize: 12,
    color: '#999',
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
