'use client'
import { useRouter } from "next/navigation";
import UserForm from "../Users/UserForm";


export default function RegisterForm() {
  const router = useRouter();

  return (
    <UserForm
      mode='register'
      onSuccess={() => router.push("/login")}
    />
  )
} 