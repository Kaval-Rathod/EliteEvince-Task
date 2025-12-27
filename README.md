# Form Builder Mobile App

A dynamic form builder application built with React Native and Expo Router.

## Features

### 1. Dashboard Screen
- **Sidebar Navigation** - Displays Form Builder menu and all dynamically created custom forms
- **Quick Stats** - Shows total number of forms created
- **Quick Actions** - Direct access to create new forms
- **Recent Forms** - Quick access to recently created forms

### 2. Form Builder Screen
- **Forms List** - Displays all created custom forms with field counts and creation dates
- **Add Form** - Floating action button to create new forms
- **Form Details** - Tap any form to view its complete field structure

### 3. New Form Screen
- **Form Name** - Set a custom name for your form
- **Field Builder** - Add dynamic fields with:
  - Label text
  - Type dropdown (Text, Number, Textarea, Date, Time)
  - Compulsory checkbox for required fields
- **Live Preview** - See added fields in real-time
- **Field Management** - Remove fields before saving
- **Validation** - Ensures form has a name and at least one field

### 4. Dynamic Form Data Screen
- **Data Entries List** - Shows all saved data for a specific form
- **Entry Count** - Displays number of entries and fields
- **Entry Preview** - Quick preview of first two fields
- **Add Entry** - Floating action button to create new data entries

### 5. New Form Data Entry Screen
- **Dynamic Fields** - Renders fields based on form configuration
- **Field Types**:
  - Text input
  - Number input (numeric keyboard)
  - Textarea (multiline)
  - Date picker
  - Time picker
- **Validation**:
  - Required field validation for compulsory fields
  - Number format validation
  - Real-time error display
- **Success Feedback** - Confirmation after successful save

## Technology Stack

- **React Native** - Cross-platform mobile development
- **Expo Router** - File-based routing
- **AsyncStorage** - Local data persistence
- **TypeScript** - Type safety
- **React Native Picker** - Dropdown selections
- **DateTimePicker** - Date and time inputs

## Installation & Setup

\`\`\`bash
# Install dependencies
npm install

# Start the development server
npx expo start

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios
\`\`\`

## Usage Guide

### Creating a Custom Form

1. Open the app and tap **Form Builder** from the sidebar
2. Tap the **+** button (bottom right)
3. Enter a **Form Name**
4. Add fields:
   - Enter field label
   - Select field type
   - Toggle compulsory if required
   - Tap **Add Field**
5. Repeat for all fields
6. Tap **Save** (top right)

### Submitting Data to a Form

1. From Dashboard, select a form from the sidebar OR tap it from Recent Forms
2. Tap the **+** button (bottom right)
3. Fill in all required fields (marked with *)
4. Tap **Submit** or **Save**

### Viewing Data Entries

1. Navigate to any form from the sidebar
2. All entries are listed with preview
3. Tap any entry to view complete details

## Data Storage

All data is stored locally using AsyncStorage:
- **Forms** - Stored with unique IDs, fields configuration, and metadata
- **Form Data** - Stored per form with unique entry IDs
- **Persistence** - Data persists across app restarts

## Design Features

- **Modern UI** - Clean and professional interface
- **Color Scheme** - Consistent blue (#4A90E2) theme
- **Icons** - Ionicons for visual clarity
- **Responsive** - Adapts to different screen sizes
- **Shadows & Elevation** - Material design depth
- **Floating Action Buttons** - Easy access to create actions
- **Error States** - Clear validation messages
- **Empty States** - Helpful guidance when no data exists

## Validation Rules

1. **Form Creation**:
   - Form name is required
   - At least one field must be added

2. **Field Creation**:
   - Field label is required
   - Field type must be selected

3. **Data Entry**:
   - Compulsory fields cannot be empty
   - Number fields must contain valid numbers
   - Clear error messages for all validations

## Future Enhancements

- Edit and delete forms
- Edit and delete data entries
- Export data to CSV/JSON
- Search and filter functionality
- Form templates
- Field validation rules (min/max, patterns)
- File upload fields
- Image capture fields
- Multi-select dropdown fields

## License

This project is created for demonstration purposes.
