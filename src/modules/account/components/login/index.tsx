import { medusaClient } from "@lib/config"
import { LOGIN_VIEW, useAccount } from "@lib/context/account-context"
import Button from "@modules/common/components/button"
import Input from "@modules/common/components/input"
import Spinner from "@modules/common/icons/spinner"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { FieldValues, useForm } from "react-hook-form"
import Link from "next/link"
import { motion } from "framer-motion"

interface SignInCredentials extends FieldValues {
  email: string
  password: string
}

const Login = () => {
  const { loginView, refetchCustomer } = useAccount()
  const [_, setCurrentView] = loginView
  const [authError, setAuthError] = useState<string | undefined>(undefined)
  const router = useRouter()

  const handleError = (_e: Error) => {
    setAuthError("Invalid email or password")
  }

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, touchedFields },
  } = useForm<SignInCredentials>()

  const onSubmit = handleSubmit(async (credentials) => {
    setAuthError(undefined)
    await medusaClient.auth
      .authenticate(credentials)
      .then(() => {
        refetchCustomer()
        router.push("/account")
      })
      .catch(handleError)
  })

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-md w-full flex flex-col items-center border border-neutral-100 bg-white/90 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-[0_24px_70px_rgba(0,0,0,0.05)]"
    >
      {isSubmitting && (
        <div className="z-50 fixed inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
          <Spinner size={32} />
        </div>
      )}
      
      <div className="w-full text-center mb-8">
        <h1 className="text-3xl font-extrabold text-neutral-900 tracking-tight">Welcome Back</h1>
        <p className="text-sm text-neutral-500 mt-2">
          Sign in to access your custom deals & orders
        </p>
      </div>

      {/* Social login buttons mock */}
      <div className="w-full flex flex-col gap-3 mb-6">
        <button 
          type="button" 
          onClick={() => {}} 
          className="w-full flex items-center justify-center gap-3 py-3 border border-neutral-200 rounded-xl bg-white hover:bg-neutral-50 text-sm font-semibold text-neutral-700 transition-colors duration-200"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>
      </div>

      <div className="relative w-full flex items-center justify-center my-4">
        <hr className="w-full border-neutral-200" />
        <span className="absolute bg-white px-3 text-xs text-neutral-400 uppercase tracking-widest font-semibold">
          or use email
        </span>
      </div>

      <form className="w-full mt-4" onSubmit={onSubmit}>
        <div className="flex flex-col w-full gap-y-4">
          <Input
            label="Email Address"
            {...register("email", { required: "Email is required" })}
            autoComplete="email"
            errors={errors}
            touched={touchedFields}
          />
          <Input
            label="Password"
            {...register("password", { required: "Password is required" })}
            type="password"
            autoComplete="current-password"
            errors={errors}
            touched={touchedFields}
          />
        </div>

        {authError && (
          <div className="mt-3 p-3 bg-rose-50 border border-rose-100 rounded-xl text-center">
            <span className="text-rose-500 text-xs font-semibold">
              These credentials do not match our records
            </span>
          </div>
        )}

        <button 
          type="submit" 
          className="w-full mt-6 py-4 rounded-xl font-bold bg-[#3D8B7A] hover:bg-[#327365] text-white shadow-lg shadow-[#3D8B7A]/20 transition-all duration-300"
        >
          Sign In
        </button>
      </form>

      <div className="text-center text-sm text-neutral-600 mt-8 space-y-3">
        <p>
          Not a customer?{" "}
          <button
            onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
            className="text-[#3D8B7A] font-bold hover:underline"
          >
            Join us today
          </button>
        </p>
        
        <p className="text-xs pt-4 border-t border-neutral-100">
          Want to sell on Rayvvin?{" "}
          <Link href="https://vendor.rayvvin.com/login" className="text-[#3D8B7A] font-bold hover:underline inline-flex items-center gap-1">
            Register as Seller →
          </Link>
        </p>
      </div>
    </motion.div>
  )
}

export default Login
