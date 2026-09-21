export const getBatchMessageIfElse = (count) => {
  if (count === 0) {
    return "No Students Found";
  } else if (count >= 1 && count <= 5) {
    return "Small Batch";
  } else {
    return "Large Batch";
  }
};

export const getBatchMessageSwitch = (count) => {
  switch (true) {
    case count === 0:
      return "No Students Found";
    case count >= 1 && count <= 5:
      return "Small Batch";
    default:
      return "Large Batch";
  }
};

export const getBatchMessageTernary = (count) => {
  return count === 0
    ? "No Students Found"
    : count <= 5
    ? "Small Batch"
    : "Large Batch";
};
