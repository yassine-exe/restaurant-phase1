import { SignUp } from "@clerk/nextjs";
import { Suspense } from "react";

export const metadata = {
  title: "Create account | Olive Table",
};

export default function SignUpPage() {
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
      <Suspense fallback={<p>Loading sign up...</p>}>
        <SignUp
          routing="path"
          path="/sign-up"
          signInUrl="/sign-in"
          fallbackRedirectUrl="/account"
        />
      </Suspense>
    </main>
  );
}
