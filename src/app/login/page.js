import SignInForm from "@/components/SignInForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full p-6 md:p-12 bg-white dark:bg-gray-800 shadow-xl rounded-2xl">
        <SignInForm />
        <p className="text-sm text-center mt-4 text-gray-700 dark:text-gray-300">
          Don't have an account?{" "}
          <Link href="/signup" className="text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
