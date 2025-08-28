"use client";

import { signOut } from "next-auth/react";
import { Session } from "next-auth";
import Image from "next/image";

interface UserProfileProps {
  session: Session;
}

export default function UserProfile({ session }: UserProfileProps) {
  const handleSignOut = () => signOut({ callbackUrl: "/" });

  const avatar =
    session.user?.image ??
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      session.user?.name || "User"
    )}&background=2563eb&color=fff`;

  return (
    <section className="bg-white shadow rounded-lg p-6 mb-8">
      <div className="flex items-center gap-4">
        <Image
          src={avatar}
          alt={session.user?.name || "User"}
          width={64}
          height={64}
          className="rounded-full"
          priority
        />
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-gray-900">
            {session.user?.name ?? "Authenticated User"}
          </h2>
          <p className="text-gray-600">{session.user?.email}</p>
          <p className="text-sm text-gray-500 mt-1">Signed in</p>
        </div>
        <button
          onClick={handleSignOut}
          className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          Sign Out
        </button>
      </div>
    </section>
  );
}
