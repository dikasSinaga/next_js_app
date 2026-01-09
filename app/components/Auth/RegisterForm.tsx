'use client'
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Input } from "../ui/input";
import UserForm from "../Users/UserForm";

// export default function RegisterForm() {
//   const router = useRouter();
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSave = async () => {
//     try {
//       const payload = {
//         name,
//         email,
//         password,
//       }
//       setLoading(true);
//       const result = await fetch('api/users', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(payload)
//       })
//       const data = await result.json();
//       console.log(data.message);
//       if (data.message == 'Register Success') {
//         router.push('/login');
//       }
//     } catch (error) {
//       console.log('Error Post Register User!');
//     } finally {
//       setLoading(false);
//     }

//   }

//   return (
//     <div className="w-full max-w-sm p-8 rounded-2xl backdrop-blur-2xl 
//     bg-white/5 border border-white/10 shadow-[0_0_40px_rgba(255,255,255,0.05)] relative">
//       <h2 className="text-3xl font-bold text-center mb-8 text-white 
//       drop-shadow-md">Register</h2>
//       {loading ? (
//         <div className="flex flex-col items-center gap-2 py-10">
//           <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-transparent"></div>
//           <p className="text-gray-400 text-sm">Loading, please wait..</p>
//         </div>
//       ) : (
//         <div className="space-y-6">
//           <div className="space-y-2">
//             <Input
//               label={'Name'}
//               type='text'
//               placeholder='my name'
//               onChange={(e) => setName(e.target.value)}
//             />
//             <Input
//               label={'Email'}
//               type='text'
//               placeholder='mail@m.com'
//               onChange={(e) => setEmail(e.target.value)}
//             />
//             <Input
//               label={'Password'}
//               type='password'
//               placeholder='*****'
//               onChange={(e) => setPassword(e.target.value)}
//             />
//             <button onClick={handleSave}
//               className="mt-2 px-4 py-2 p-4 bg-green-400 hover:bg-green-500 text-white 
//               font-semibold rounded-lg transition"
//             >save</button>
//           </div>
//         </div>

//       )}
//     </div>
//   )
// }

export default function RegisterForm() {
  const router = useRouter();

  return (
    <UserForm
      mode='register'
      onSuccess={() => router.push("/login")}
    />
  )
} 