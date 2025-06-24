const onlyNumbers = (v: string) => v.replace(/\D+/g, '');

const onlyWordsAndSpaces = (v: string) => v.replace(/[^\w\s]/g, '');

function escapeRegExp(s: string) {
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions#Escaping
  return s.replace(/[.*+\-?^${}()|[\]\\]/g, '\\$&');
}

const removeEmojis = (str: string) => {
  const regex =
    /(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/g;
  return str.replace(regex, '');
};

const validateEmail = (email: string) => {
  if (!email) {
    return false;
  }
  const reg = /^\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/;
  return reg.test(email);
};

const passwordValidation = (val: string) => {
  const OB = {
    minChar: false,
    space: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  };
  if (val) {
    OB.minChar = val.length >= 8;
    OB.space = !/\s/g.test(val);
    OB.uppercase = /.*[A-Z]/.test(val);
    OB.lowercase = /.*[a-z]/.test(val);
    OB.number = /\d/.test(val);
    OB.special = /.*?[#?!@$%^&*-.]/.test(val);
  }
  //@ts-ignore
  return Object.keys(OB).every((ele: string) => OB[ele]);
};

export {
  onlyNumbers,
  onlyWordsAndSpaces,
  escapeRegExp,
  removeEmojis,
  validateEmail,
  passwordValidation,
};
