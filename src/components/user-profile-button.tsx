import { Suspense } from "react"
import { getProfileAction } from "@/actions/profile-action"
import { profileResponseSchema } from "@/schemas/profile.response.schema"

function ProfileSkeleton() {
  return (
    <div className="flex items-center gap-2 animate-pulse">
      <div className="h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-700" />
      <div className="h-4 w-20 rounded bg-zinc-200 dark:bg-zinc-700" />
    </div>
  )
}

async function ProfileInfo() {
  const result = await getProfileAction()
  let name = "User"
  let role = ""

  if (result.success) {
    const parsed = profileResponseSchema.safeParse(result.data)
    if (parsed.success) {
      name = parsed.data.user.name
      role = parsed.data.user.role
    }
  }

  return (
    <div className="flex items-center gap-2">
      <span className="flex items-center justify-center rounded-full w-10 h-10 bg-zinc-100 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-400">
        {role.charAt(0).toUpperCase()}
      </span>
      <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
        {name}
      </span>
    </div>
  )
}

const UserProfileButton = () => {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <ProfileInfo />
    </Suspense>
  )
}

export default UserProfileButton
