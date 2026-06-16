import { medusaClient } from "@lib/config"
import { LOGIN_VIEW, useAccount } from "@lib/context/account-context"
import Checkbox from "@modules/common/components/checkbox"
import Input from "@modules/common/components/input"
import Spinner from "@modules/common/icons/spinner"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { FieldValues, useForm } from "react-hook-form"
import { toast } from "react-toastify"
import { motion } from "framer-motion"

const supabase_anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

interface RegisterCredentials extends FieldValues {
  first_name: string
  last_name: string
  email: string
  password: string
  phone?: string
  agree?: boolean
}

const Register = () => {
  const { loginView, refetchCustomer } = useAccount()
  const [_, setCurrentView] = loginView
  const [authError, setAuthError] = useState<string | undefined>(undefined)
  const [agree, setAgree] = useState<boolean>(false)
  const router = useRouter()

  const handleError = (e: Error) => {
    setAuthError("An error occurred. Please try again.")
    throw new Error(e.message)
  }

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, touchedFields },
  } = useForm<RegisterCredentials>()

  async function sendCustomerSignupEmail(data: {
    email: string
    first_name: string
    last_name?: string
    phone: string
  }) {
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "customer_signup",
          data,
        }),
      })

      if (!res.ok) {
        const result = await res.json()
        throw new Error(result.message || "Failed to send signup email.")
      }

      return true
    } catch (err) {
      console.error("Signup email error:", err)
      return false
    }
  }

  async function generateTerm(email, userType) {
    try {
      const response = await fetch(
        "https://qqhnbezrwcbdyidfudcs.supabase.co/functions/v1/generate-terms-pdf",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${supabase_anon}`,
          },
          body: JSON.stringify({ email, userType }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate terms")
      }

      return data
    } catch (error: any) {
      console.error("Error generating terms:", error.message)
      return { error: error.message }
    }
  }

  const onSubmit = handleSubmit(async (credentials) => {
    setAuthError(undefined)
    if (!agree) {
      setAuthError("You must agree to the terms and conditions")
      return
    }
    if (credentials.password !== credentials.conf_password) {
      setAuthError("Passwords do not match")
      return
    }
    delete credentials.conf_password
    credentials.phone = credentials.phone?.replace(/\D/g, "")
    credentials.first_name = credentials.first_name.trim()
    credentials.last_name = credentials.last_name.trim()
    credentials.email = credentials.email.trim().toLowerCase()
    credentials.password = credentials.password.trim()

    await toast.promise(
      medusaClient.customers
        .create(credentials)
        .then(() => {
          console.log("Customer created successfully")
          generateTerm(credentials.email, "customer")
            .then((result) => console.log("Response:", result))
            .catch((error) => console.error("Request failed:", error))
          sendCustomerSignupEmail({
            email: credentials.email,
            first_name: credentials.first_name,
            last_name: credentials.last_name,
            phone: credentials.phone ?? "",
          })
          refetchCustomer()
          router.push("/account")
        })
        .catch(handleError),
      {
        pending: "Creating Account",
        success: "Account Created Successfully",
        error: "Account Creation Failed",
      }
    )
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

      <div className="w-full text-center mb-6">
        <h1 className="text-3xl font-extrabold text-neutral-900 tracking-tight">Create Profile</h1>
        <p className="text-sm text-neutral-500 mt-2">
          Join Rayvvin for a seamless shopping experience
        </p>
      </div>

      <form className="w-full flex flex-col gap-y-4" onSubmit={onSubmit}>
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="First Name"
            {...register("first_name", { required: "Required" })}
            autoComplete="given-name"
            errors={errors}
            touched={touchedFields}
          />
          <Input
            label="Last Name"
            {...register("last_name", { required: "Required" })}
            autoComplete="family-name"
            errors={errors}
            touched={touchedFields}
          />
        </div>
        <Input
          label="Email Address"
          {...register("email", { required: "Email is required" })}
          autoComplete="email"
          errors={errors}
          touched={touchedFields}
        />
        <Input
          label="Phone Number"
          {...register("phone")}
          autoComplete="tel"
          errors={errors}
          touched={touchedFields}
        />
        <Input
          label="Password"
          {...register("password", { required: "Password is required" })}
          type="password"
          autoComplete="new-password"
          errors={errors}
          touched={touchedFields}
        />
        <Input
          label="Confirm Password"
          {...register("conf_password", { required: "Confirmation required" })}
          type="password"
          autoComplete="conf_password"
          errors={errors}
          touched={touchedFields}
        />

        {authError && (
          <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-center">
            <span className="text-rose-500 text-xs font-semibold">{authError}</span>
          </div>
        )}

        <div className="text-xs text-neutral-500 leading-normal my-2">
          By registering, you confirm you agree to Rayvvin&apos;s{" "}
          <Link href="/privacy" className="text-[#3D8B7A] underline hover:text-[#327365]">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms-and-conditions" className="text-[#3D8B7A] underline hover:text-[#327365]">
            Terms of Use
          </Link>
          .
        </div>

        <div className="flex items-start gap-2">
          <Checkbox
            checked={agree}
            onChange={() => setAgree(!agree)}
            label="I accept the Terms and Conditions"
          />
        </div>

        <button 
          type="submit" 
          className="w-full mt-4 py-4 rounded-xl font-bold bg-[#3D8B7A] hover:bg-[#327365] text-white shadow-lg shadow-[#3D8B7A]/20 transition-all duration-300"
        >
          Create Account
        </button>
      </form>

      <div className="text-center text-sm text-neutral-600 mt-6 space-y-3">
        <p>
          Already a member?{" "}
          <button
            onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
            className="text-[#3D8B7A] font-bold hover:underline"
          >
            Sign in here
          </button>
        </p>
        
        <p className="text-xs pt-4 border-t border-neutral-100">
          Seller onboard?{" "}
          <Link href="https://vendor.rayvvin.com/login" className="text-[#3D8B7A] font-bold hover:underline inline-flex items-center gap-1">
            Seller Portal →
          </Link>
        </p>
      </div>
    </motion.div>
  )
}

export default Register
