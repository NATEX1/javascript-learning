// src/middleware.js
import { withAuth } from "next-auth/middleware";

export default withAuth(
  () => {
    console.log("hello from middleware!");
  },
  {
    callbacks: {
      async authorized({ token }) {
        return !!token;
      },
    },
    pages: {
      signIn: "/auth/sign-in",
    },
  }
);

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|auth/sign-in|auth/sign-up).*)",
  ],
};
