const pipe =
  (...funcs: any) =>
  (value: any) =>
    funcs.reduce((v: any, f: any) => f(v), value);

export default pipe;
