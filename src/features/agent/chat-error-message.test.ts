import { expect, test } from "vitest";
import ApiError from "@/lib/api/api-error";
import chatErrorMessage from "./chat-error-message";

test("pesan galat chat selalu bisa dibaca pemilik", () => {
  const show = (message: string) => chatErrorMessage(new Error(message));
  expect(show('{"error":{"message":"Masuk dulu"}}')).toBe("Masuk dulu");
  expect(show("<html>Galat di /srv/rahasia.ts</html>")).toBe(
    "Server bermasalah, coba lagi",
  );
  expect(show("null")).toBe("Server bermasalah, coba lagi");
  expect(show("")).toBe("Server bermasalah, coba lagi");
  expect(chatErrorMessage(new ApiError(401, "Masuk dulu, ya"))).toBe(
    "Masuk dulu, ya",
  );
  expect(chatErrorMessage(new TypeError("Failed to fetch"))).toBe(
    "Koneksi terputus, coba lagi",
  );
});
