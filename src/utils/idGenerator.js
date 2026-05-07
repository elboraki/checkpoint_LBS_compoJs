export const createIdGenerator = (prefix = "item") => {
  let counter = 0;

  return () => `${prefix}-${++counter}`;
};
