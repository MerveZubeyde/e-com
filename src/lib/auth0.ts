import {
  Auth0Client,
  filterDefaultIdTokenClaims,
} from "@auth0/nextjs-auth0/server";

export const auth0 = new Auth0Client({
  signInReturnToPath: "/user/dashboard",
  httpTimeout: 15000,

  async beforeSessionSaved(session) {
    const roles = session.user["https://e-com.example.com/roles"];

    return {
      ...session,
      user: {
        ...filterDefaultIdTokenClaims(session.user),
        "https://e-com.example.com/roles": Array.isArray(roles)
          ? roles.filter((role) => typeof role === "string")
          : [],
      },
    };
  },
});
