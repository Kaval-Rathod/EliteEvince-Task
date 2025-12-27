import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
const FORMS_KEY = '@forms';
const FORM_DATA_KEY = '@form_data_';

// Form field type
export interface FormField {
  id: string;
  label: string;
  type: 'Text' | 'Number' | 'Textarea' | 'Date' | 'Time';
  compulsory: boolean;
}

// Form type
export interface CustomForm {
  id: string;
  name: string;
  fields: FormField[];
  createdAt: number;
}

// Form data entry type
export interface FormDataEntry {
  id: string;
  formId: string;
  data: { [fieldId: string]: string };
  createdAt: number;
}

// Get all forms
export const getAllForms = async (): Promise<CustomForm[]> => {
  try {
    const formsJson = await AsyncStorage.getItem(FORMS_KEY);
    return formsJson ? JSON.parse(formsJson) : [];
  } catch (error) {
    console.error('Error getting forms:', error);
    return [];
  }
};

// Save a new form
export const saveForm = async (form: CustomForm): Promise<void> => {
  try {
    const forms = await getAllForms();
    forms.push(form);
    await AsyncStorage.setItem(FORMS_KEY, JSON.stringify(forms));
  } catch (error) {
    console.error('Error saving form:', error);
    throw error;
  }
};

// Get form by ID
export const getFormById = async (formId: string): Promise<CustomForm | null> => {
  try {
    const forms = await getAllForms();
    return forms.find(form => form.id === formId) || null;
  } catch (error) {
    console.error('Error getting form by ID:', error);
    return null;
  }
};

// Get all data entries for a specific form
export const getFormDataEntries = async (formId: string): Promise<FormDataEntry[]> => {
  try {
    const dataJson = await AsyncStorage.getItem(FORM_DATA_KEY + formId);
    return dataJson ? JSON.parse(dataJson) : [];
  } catch (error) {
    console.error('Error getting form data entries:', error);
    return [];
  }
};

// Save a data entry for a form
export const saveFormDataEntry = async (formId: string, entry: FormDataEntry): Promise<void> => {
  try {
    const entries = await getFormDataEntries(formId);
    entries.push(entry);
    await AsyncStorage.setItem(FORM_DATA_KEY + formId, JSON.stringify(entries));
  } catch (error) {
    console.error('Error saving form data entry:', error);
    throw error;
  }
};

// Clear all data (for testing)
export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};
