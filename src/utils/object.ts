const setProperty = (obj: any, path: any, payload: any) => {
  return {
    ...obj,
    [path]: payload,
  };
};

const isObjectEmpty = (objectName: any) => {
  return (
    objectName &&
    Object.keys(objectName).length === 0 &&
    objectName.constructor === Object
  );
};

export { setProperty, isObjectEmpty };
