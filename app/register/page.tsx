import { RegisterForm } from "@/components/auth/register-form"
import { StickyNote } from "lucide-react"

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="flex items-center gap-3 mb-8">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground">
          <StickyNote className="w-5 h-5" />
        </div>
        <span className="text-xl font-bold">메모장</span>
      </div>
      <RegisterForm />
    </div>
  )
}
