import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { taroLOStyle } from "./styles";

export const LoadingOverlay = () => (
  <View className={taroLOStyle({ size: "lg" })}>
    {/* <View style={styles.content}>
      <ActivityIndicator size={48} color="#111827" />
      <Text style={styles.text}>Загрузка...</Text>
    </View> */}
  </View>
);
