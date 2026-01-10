'use client'
import UserForm from "@/app/components/Users/UserForm";
import { useRouter } from "next/navigation";

export default function EditUserClient({ user }: any) {
  const router = useRouter();
  return (
    <UserForm
      mode="edit"
      initialValues={user}
      onSuccess={() => router.push('/dashboard')}
    />
  )
} 