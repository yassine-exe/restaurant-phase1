import { SignIn } from "@clerk/nextjs";
import { Suspense } from "react";

export const metadata = {
  title: "Sign in | Olive Table",
};

export default function SignInPage() {
  return (
    <main
      style={{
        display: "grid",
        placeItems: "center",
        minHeight: "70vh",
        padding: "48px 16px",
        background: "#f8f4ec",
      }}
    >
      <Suspense fallback={<p>Loading sign in...</p>}>
        <SignIn
          routing="path"
          path="/sign-in"
          signUpUrl="/sign-up"
          fallbackRedirectUrl="/account"
        />
      </Suspense>
    </main>
  );
}
