import { View, Text, TouchableOpacity } from 'react-native';

type props = {
  title: string;
};
const CustomButton = ({ title }: props) => {
  return (
    <TouchableOpacity className={styles.button}>
      <Text className={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton;

const styles = {
  button: `bg-primary mt-4 w-full rounded-full py-3 text-white`,
  buttonText: `text-white text-center font-manrope-semibold `,
};
