declare module "redux-persist/lib/storage/createWebStorage" {
  export default function createWebStorage(type: "local" | "session"): Storage;
}