import NextAuth from "next-auth";
import { authConfig } from "./auth.config.js";

export default NextAuth(authConfig).auth;

export const config = {
  matcher: [
    "/api/:path*",
    "/products/:path*",
  ],
};
