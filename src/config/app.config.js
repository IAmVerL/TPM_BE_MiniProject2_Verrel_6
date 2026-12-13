import "dotenv/config";

export const port = Number(process.env.PORT || 3000);
export const origins = (process.env.CORS_ORIGINS || "")
  .split(",").map((origin) => origin.trim()).filter(Boolean);
