import serverless from "serverless-http";
import app from "./app";

// Configure serverless-http to handle base path mapping
export const handler = serverless(app, {
  basePath: process.env.BASE_PATH || "",
  requestId: "true",
});
