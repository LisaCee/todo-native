import CircleButton from "@/components/CircleButton";
import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

import AddTodoModal from "@/components/AddTodoModal";

export default function Index() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  return (
    <View style={styles.container}>
      <View style={styles.footerContainer}>
        <View style={styles.footerRow}>
          <CircleButton onPress={toggleModal} />
        </View>
      </View>
      <View>
      <AddTodoModal isVisible={isOpen} onClose={toggleModal}/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#261639",
  },
  footerContainer: {
    position: "absolute",
    bottom: 24,
  },
  footerRow: {
    alignItems: "center",
    flexDirection: "row",
  },
  modal: {

  }
});
