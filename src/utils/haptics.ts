import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

// Petites vibrations de confirmation. Sans effet sur le web.

export function tapFeedback() {
  if (Platform.OS !== 'web') void Haptics.selectionAsync();
}

export function successFeedback() {
  if (Platform.OS !== 'web') void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
}
