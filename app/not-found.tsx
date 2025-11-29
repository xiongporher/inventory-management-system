"use client";
import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-50 to-purple-100">
      <div className="max-w-md w-full text-center space-y-8 p-8">
        {/* 404 Error Display */}
        <div className="space-y-4">
          <h1 className="text-9xl font-bold text-purple-600">404</h1>
          <h2 className="text-3xl font-semibold text-gray-800">
            Page Not Found
          </h2>
          <p className="text-gray-600">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It
            might have been moved or deleted.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center space-x-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
          >
            <Home className="w-5 h-5" />
            <span>Go Home</span>
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center space-x-2 bg-white text-purple-600 border-2 border-purple-600 px-6 py-3 rounded-lg hover:bg-purple-50 transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Go Back</span>
          </button>
        </div>

        {/* Additional Help Links */}
        {/* <div className="pt-8 border-t border-purple-200">
          <p className="text-sm text-gray-600 mb-3">Need help? Try these:</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link
              href="/dashboard"
              className="text-purple-600 hover:text-purple-700 hover:underline"
            >
              Dashboard
            </Link>
            <Link
              href="/inventory"
              className="text-purple-600 hover:text-purple-700 hover:underline"
            >
              Inventory
            </Link>
            <Link
              href="/settings"
              className="text-purple-600 hover:text-purple-700 hover:underline"
            >
              Settings
            </Link>
          </div>
        </div> */}
      </div>
    </div>
  );
}
