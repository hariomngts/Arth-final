import {ICONS} from 'assets';
import React, {forwardRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {TextInputProps} from 'react-native';

// import { Icons } from 'assets';
import TextInputField from '../TextInput';

const PasswordInput = forwardRef((props: TextInputProps | any, ref) => {
  const {t} = useTranslation();
  const [secureTextEntry, setSecureTextEntry] = useState(true);

  const handleInput = () => {
    setSecureTextEntry(!secureTextEntry);
  };

  return (
    <TextInputField
      ref={ref}
      {...props}
      label={t(props.label || 'Password')}
      icon={secureTextEntry ? ICONS.closeEye : ICONS.eye}
      onIconPress={handleInput}
      secureTextEntry={secureTextEntry}
    />
  );
});

export default PasswordInput;
