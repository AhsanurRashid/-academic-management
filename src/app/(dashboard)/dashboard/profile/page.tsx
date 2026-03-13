import { Suspense } from "react";
import { getProfileAction } from "@/actions/profile-action";
import { profileResponseSchema } from "@/schemas/profile.response.schema";

function ProfileSkeleton() {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
      <div className="flex items-center gap-4 animate-pulse">
        <div className="h-16 w-16 rounded-full bg-zinc-200 dark:bg-zinc-700" />
        <div className="flex flex-col gap-2">
          <div className="h-5 w-40 rounded bg-zinc-200 dark:bg-zinc-700" />
          <div className="h-4 w-56 rounded bg-zinc-200 dark:bg-zinc-700" />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="mb-1 h-3 w-16 rounded bg-zinc-200 dark:bg-zinc-700" />
            <div className="h-4 w-36 rounded bg-zinc-200 dark:bg-zinc-700" />
          </div>
        ))}
      </div>
    </div>
  );
}

async function ProfileDetails() {
  const result = await getProfileAction();

  if (!result.success) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-900/20">
        <p className="text-sm text-red-600 dark:text-red-400">
          {result.message || "Failed to load profile."}
        </p>
      </div>
    );
  }

  const parsed = profileResponseSchema.safeParse(result.data);

  if (!parsed.success) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-900/20">
        <p className="text-sm text-red-600 dark:text-red-400">
          Invalid profile data received.
        </p>
      </div>
    );
  }

  const { user } = parsed.data;

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-100 text-xl font-semibold text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            {user.name}
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {user.email}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-medium uppercase text-zinc-400 dark:text-zinc-500">
            Role
          </p>
          <p className="mt-1 text-sm capitalize text-zinc-900 dark:text-zinc-50">
            {user.role}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase text-zinc-400 dark:text-zinc-500">
            User ID
          </p>
          <p className="mt-1 text-sm text-zinc-900 dark:text-zinc-50">
            {user._id}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase text-zinc-400 dark:text-zinc-500">
            Member Since
          </p>
          <p className="mt-1 text-sm text-zinc-900 dark:text-zinc-50">
            {new Date(user.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase text-zinc-400 dark:text-zinc-500">
            Last Updated
          </p>
          <p className="mt-1 text-sm text-zinc-900 dark:text-zinc-50">
            {new Date(user.updatedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Profile
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Your account information.
        </p>
      </div>

      <Suspense fallback={<ProfileSkeleton />}>
        <ProfileDetails />
      </Suspense>
    </div>
  );
}
