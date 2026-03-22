// Hardcode the values for development
export const apiVersion = "2023-10-01"
export const dataset = "production"
export const projectId = "t3j69kfz"

// Optional: Keep this function if you want to validate
export function assertValue<T>(v: T | undefined, errorMessage: string): T {
  if (v === undefined) {
    throw new Error(errorMessage)
  }
  return v
}