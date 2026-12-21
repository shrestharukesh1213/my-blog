export function getErrorMessage(data) {
  if (data?.errors && typeof data.errors === "object") {
    return Object.values(data.errors).flat().join(" ");
  }

  return (
    data?.message || data?.detail || data?.title || "Something went wrong."
  );
}
