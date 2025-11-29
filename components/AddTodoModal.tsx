import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { PropsWithChildren, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type Props = PropsWithChildren<{
  isVisible: boolean;
  onClose: () => void;
}>;

export default function AddTodoModal({ isVisible, children, onClose }: Props) {
     const [text, onChangeText] = useState<string>("Add a todo");

     
  return (
    <View>
      <Modal animationType="slide" transparent={true} visible={isVisible}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text>Add an item</Text>
            <Pressable onPress={onClose}>
              <MaterialIcons name="close" size={24} />
            </Pressable>
          </View>
         <TextInput onChangeText={onChangeText} value={text} />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  modalContent: {
    height: "45%",
    width: "90%",
    position: "absolute",
    bottom: 0,
    backgroundColor: "white",
    flex: 1,
    flexDirection: "column",
    margin: 16,
    padding: 16,
    borderTopRightRadius: 18,
    borderTopLeftRadius: 18,
  },
  header: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
});
