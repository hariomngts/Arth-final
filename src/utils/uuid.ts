import uuid from 'react-native-uuid';

const generateUUID = () => {
  return uuid.v4();
};

export { generateUUID };
