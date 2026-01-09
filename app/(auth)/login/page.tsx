
import LoginForm from "../../components/Auth/LoginForm";

export default function LoginPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center
      bg-gradient-to-b from-gray-900 via-gray-950 to-black
      px-4 py-6"
    >
      {/* Glow Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 
        w-96 h-96 bg-purple-500/10 blur-3xl rounded-full"></div>

        <div className="absolute bottom-10 right-10 
        w-72 h-72 bg-indigo-500/10 blur-3xl rounded-full"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <LoginForm />
      </div>
    </div>
  );
}

