export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;
export const MAX_MESSAGE_LENGTH = 100;
export const ALLOWED_FILE_EXTENSIONS = [".pdf", ".doc", ".docx"];

export function validateSelectedFiles(files) {
  if (!files.length) {
    return { valid: true, message: "" };
  }

  for (const file of files) {
    const lowerName = file.name.toLowerCase();
    const allowed = ALLOWED_FILE_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!allowed) {
      return {
        valid: false,
        message: "Only PDF, DOC, and DOCX files are allowed.",
      };
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return {
        valid: false,
        message: "Each file must be 10 MB or smaller.",
      };
    }
  }

  return { valid: true, message: "" };
}

export function sanitizeErrorDetail(detail) {
  if (!detail) {
    return "Request failed. Please try again.";
  }
  if (Array.isArray(detail)) {
    return detail.map((item) => item.msg || "Invalid input").join(" ");
  }
  if (typeof detail === "string") {
    return detail.slice(0, 300);
  }
  return "Request failed. Please try again.";
}
