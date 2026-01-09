import UserForm from "@/app/components/Users/UserForm";
import { useRouter } from "next/router";

export default function CreateUserPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b
    from-gray-900 via-gray-950 to-black px-4 py-6">
      <div className="w-full max-w-md relative z-10">
        <h2 className="text-xl text-white mb-4 font-semobold">
          Create New User (Admin)
        </h2>
        <UserForm
          mode='create'
          onSuccess={() => router.push("/users")}
        />
      </div>
    </div>
  )
}