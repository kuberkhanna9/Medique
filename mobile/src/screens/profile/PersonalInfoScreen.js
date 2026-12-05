import { DetailHeader } from "../../design/Kit";
import { createDetailStyles } from "../../design/theme";
import React, { useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
  TouchableOpacity,
} from "react-native";
import { Input, Button, Text, Icon } from "react-native-elements";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

const PersonalInfoScreen = ({ navigation }) => {
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 234 567 8900",
    location: "New York, USA",
    bio: "Software Developer | Tech Enthusiast",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const handleSave = () => {
    setUser(editedUser);
    setIsEditing(false);
    Alert.alert("Success", "Profile updated successfully");
  };

  const handleCancel = () => {
    setEditedUser(user);
    setIsEditing(false);
  };

  const renderHeader = () => (
    <DetailHeader
      title="Personal Information"
      subtitle="The everyday details that make up your personal space."
      icon="person-outline"
      eyebrow="ACCOUNT DETAILS"
    />
  );

  const renderInputField = (
    label,
    value,
    onChangeText,
    icon,
    keyboardType = "default",
    multiline = false,
  ) => (
    <View style={styles.inputContainer}>
      <Input
        label={label}
        value={value}
        onChangeText={onChangeText}
        disabled={!isEditing}
        leftIcon={{
          type: "ionicon",
          name: icon,
          color: isEditing ? "#24765F" : "#819087",
          size: 20,
        }}
        labelStyle={styles.inputLabel}
        inputStyle={[styles.input, multiline && styles.multilineInput]}
        inputContainerStyle={[
          styles.inputContainerStyle,
          isEditing && styles.activeInputContainer,
        ]}
        keyboardType={keyboardType}
        autoCapitalize={label === "Email" ? "none" : "words"}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
      />
    </View>
  );

  return (
    <SafeAreaView edges={[]} style={styles.container}>
      {renderHeader()}
      <ScrollView style={styles.scrollView}>
        <View style={styles.formCard}>
          {renderInputField(
            "Full Name",
            editedUser.name,
            (text) => setEditedUser({ ...editedUser, name: text }),
            "person-outline",
          )}

          {renderInputField(
            "Email",
            editedUser.email,
            (text) => setEditedUser({ ...editedUser, email: text }),
            "mail-outline",
            "email-address",
          )}

          {renderInputField(
            "Phone",
            editedUser.phone,
            (text) => setEditedUser({ ...editedUser, phone: text }),
            "call-outline",
            "phone-pad",
          )}

          {renderInputField(
            "Location",
            editedUser.location,
            (text) => setEditedUser({ ...editedUser, location: text }),
            "location-outline",
          )}

          {renderInputField(
            "Bio",
            editedUser.bio,
            (text) => setEditedUser({ ...editedUser, bio: text }),
            "information-circle-outline",
            "default",
            true,
          )}

          <View style={styles.buttonContainer}>
            {isEditing ? (
              <>
                <Button
                  title="Save Changes"
                  onPress={handleSave}
                  containerStyle={[styles.button, styles.saveButton]}
                  buttonStyle={styles.saveButtonStyle}
                  titleStyle={styles.buttonText}
                  icon={{
                    name: "checkmark-outline",
                    type: "ionicon",
                    size: 20,
                    color: "#fff",
                  }}
                  iconRight
                />
                <Button
                  title="Cancel"
                  type="outline"
                  onPress={handleCancel}
                  containerStyle={[styles.button, styles.cancelButton]}
                  buttonStyle={styles.cancelButtonStyle}
                  titleStyle={styles.cancelButtonText}
                />
              </>
            ) : (
              <Button
                title="Edit Profile"
                onPress={() => setIsEditing(true)}
                containerStyle={styles.button}
                buttonStyle={styles.editButtonStyle}
                titleStyle={styles.buttonText}
                icon={{
                  name: "create-outline",
                  type: "ionicon",
                  size: 20,
                  color: "#fff",
                }}
                iconRight
              />
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = createDetailStyles({
  container: {
    flex: 1,
    backgroundColor: "#F5F7F4",
  },
  headerGradient: {
    paddingTop: Platform.OS === "ios" ? 0 : 40,
  },
  header: {
    padding: 20,
  },
  backButton: {
    marginBottom: 15,
  },
  headerTitle: {
    color: "#fff",
    marginBottom: 5,
    fontWeight: "600",
  },
  subtitle: {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: 16,
  },
  scrollView: {
    flex: 1,
    marginTop: -20,
  },
  formCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    margin: 15,
    padding: 15,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  inputContainer: {
    marginBottom: 10,
  },
  inputLabel: {
    color: "#819087",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 5,
  },
  input: {
    color: "#173E36",
    fontSize: 16,
    paddingLeft: 10,
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  inputContainerStyle: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    borderColor: "#e1e8ee",
    backgroundColor: "#F5F7F4",
  },
  activeInputContainer: {
    borderColor: "#24765F",
    backgroundColor: "#fff",
  },
  buttonContainer: {
    marginTop: 30,
    paddingHorizontal: 10,
  },
  button: {
    marginVertical: 5,
  },
  saveButton: {
    marginBottom: 10,
  },
  saveButtonStyle: {
    backgroundColor: "#24765F",
    borderRadius: 10,
    paddingVertical: 12,
  },
  cancelButtonStyle: {
    borderColor: "#24765F",
    borderWidth: 2,
    borderRadius: 10,
    paddingVertical: 12,
  },
  editButtonStyle: {
    backgroundColor: "#24765F",
    borderRadius: 10,
    paddingVertical: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    marginRight: 5,
  },
  cancelButtonText: {
    color: "#24765F",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default PersonalInfoScreen;
