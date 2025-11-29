import { SignUp } from "@stackframe/stack";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-50 to-purple-100">
      <div className="max-w-md w-full space-y-8">
        <SignUp />

        <div className="text-center space-y-2">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <Link 
              href="/sign-in"
              className="text-purple-600 hover:text-purple-700 font-medium"
            >
              Sign in
            </Link>
          </p>
          <Link 
            href="/"
            className="block text-sm text-gray-500 hover:text-gray-700"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}