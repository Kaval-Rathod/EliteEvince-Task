import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { CustomForm, getAllForms } from '../utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');
const SIDEBAR_WIDTH = 250;

export default function Dashboard() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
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

  const navigateToFormBuilder = () => {
    router.push('/form-builder');
  };

  const navigateToFormData = (formId: string) => {
    router.push({
      pathname: '/form-data-list',
      params: { formId },
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setSidebarOpen(!sidebarOpen)}>
          <Ionicons name="menu" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Form Builder App</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.content}>
        {/* Sidebar */}
        {sidebarOpen && (
          <View style={styles.sidebar}>
            <View style={styles.sidebarHeader}>
              <Ionicons name="grid" size={24} color="#4A90E2" />
              <Text style={styles.sidebarTitle}>Menu</Text>
            </View>

            <TouchableOpacity
              style={styles.sidebarItem}
              onPress={navigateToFormBuilder}
            >
              <Ionicons name="create-outline" size={20} color="#333" />
              <Text style={styles.sidebarItemText}>Form Builder</Text>
            </TouchableOpacity>

            {forms.length > 0 && (
              <>
                <View style={styles.divider} />
                <Text style={styles.sidebarSubtitle}>Custom Forms</Text>

                <ScrollView style={styles.formsList}>
                  {forms.map((form) => (
                    <TouchableOpacity
                      key={form.id}
                      style={styles.formItem}
                      onPress={() => navigateToFormData(form.id)}
                    >
                      <Ionicons name="document-text-outline" size={18} color="#666" />
                      <Text style={styles.formItemText} numberOfLines={1}>
                        {form.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </>
            )}
          </View>
        )}

        {/* Main Content */}
        <View style={[styles.mainContent, !sidebarOpen && styles.mainContentFull]}>
          <ScrollView contentContainerStyle={styles.dashboard}>
            <View style={styles.welcomeCard}>
              <Ionicons name="newspaper-outline" size={50} color="#4A90E2" />
              <Text style={styles.welcomeTitle}>Welcome to Form Builder</Text>
              <Text style={styles.welcomeSubtitle}>
                Create custom forms and manage data entries
              </Text>
            </View>

            <View style={styles.statsCard}>
              <Ionicons name="folder-outline" size={36} color="#4A90E2" />
              <Text style={styles.statNumber}>{forms.length}</Text>
              <Text style={styles.statLabel}>Custom Forms</Text>
            </View>

            <TouchableOpacity
              style={styles.createFormButton}
              onPress={navigateToFormBuilder}
            >
              <Ionicons name="add-circle" size={22} color="#fff" />
              <Text style={styles.createFormButtonText}>Create New Form</Text>
            </TouchableOpacity>

            {forms.length > 0 && (
              <View style={styles.recentFormsSection}>
                <Text style={styles.sectionTitle}>Recent Forms</Text>
                {forms.slice(0, 5).map((form) => (
                  <TouchableOpacity
                    key={form.id}
                    style={styles.recentFormCard}
                    onPress={() => navigateToFormData(form.id)}
                  >
                    <View style={styles.recentFormIcon}>
                      <Ionicons name="document-text" size={20} color="#4A90E2" />
                    </View>
                    <View style={styles.recentFormContent}>
                      <Text style={styles.recentFormTitle} numberOfLines={1}>{form.name}</Text>
                      <Text style={styles.recentFormInfo}>
                        {form.fields.length} fields
                      </Text>
                    </View>
                    <View style={styles.recentFormArrow}>
                      <Ionicons name="chevron-forward" size={18} color="#999" />
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
            <View>
              {/* <TouchableOpacity onPress={() => AsyncStorage.clear()}>
                <Text>Clear AsyncStorage</Text>
              </TouchableOpacity> */}
              {/* <TouchableOpacity
                onPress={async () => {
                  const keys = await AsyncStorage.getAllKeys();
                  const items = await AsyncStorage.multiGet(keys);

                  const parsed = items.map(([key, value]) => ({
                    key,
                    value: value ? JSON.parse(value) : null,
                  }));

                  console.log(JSON.stringify(parsed, null, 2));
                }}
              >
                <Text>Show Data</Text>
              </TouchableOpacity> */}
            </View>
          </ScrollView>
        </View>
      </View>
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
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: SIDEBAR_WIDTH,
    backgroundColor: '#fff',
    borderRightWidth: 1,
    borderRightColor: '#e0e0e0',
    elevation: 3,
  },
  sidebarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  sidebarTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  sidebarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sidebarItemText: {
    fontSize: 16,
    marginLeft: 12,
    color: '#333',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 10,
  },
  sidebarSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: '#f8f8f8',
  },
  formsList: {
    flex: 1,
  },
  formItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    paddingLeft: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  formItemText: {
    fontSize: 14,
    marginLeft: 10,
    color: '#666',
    flex: 1,
  },
  mainContent: {
    flex: 1,
  },
  mainContentFull: {
    width: '100%',
  },
  dashboard: {
    padding: 16,
    paddingBottom: 30,
  },
  welcomeCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 12,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 13,
    color: '#666',
    marginTop: 6,
    textAlign: 'center',
  },
  statsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
    fontWeight: '500',
  },
  createFormButton: {
    flexDirection: 'row',
    backgroundColor: '#4A90E2',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    gap: 8,
  },
  createFormButtonText: {
    fontSize: 15,
    color: '#fff',
    fontWeight: '600',
  },
  recentFormsSection: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  recentFormCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  recentFormIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
    marginRight: 12,
  },
  recentFormContent: {
    flex: 1,
    minWidth: 0,
    marginRight: 12,
  },
  recentFormArrow: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  recentFormTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 3,
  },
  recentFormInfo: {
    fontSize: 12,
    color: '#666',
  },
});
