export const assertRequiredMethods = (label, instance, methods) => {
  for (const method of methods) {
    if (!instance || typeof instance[method] !== "function") {
      throw new Error(`${label} must implement method: ${method}`);
    }
  }
};

export const assertRequiredFields = (label, value, fields) => {
  for (const field of fields) {
    if (value[field] === undefined || value[field] === null || value[field] === "") {
      throw new Error(`${label} is missing required field: ${field}`);
    }
  }
};
