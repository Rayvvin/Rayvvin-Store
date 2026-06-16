import { Disclosure } from "@headlessui/react"
import useToggleState from "@lib/hooks/use-toggle-state"
import Button from "@modules/common/components/button"
import clsx from "clsx"
import { useEffect } from "react"

type AccountInfoProps = {
  label: string
  currentInfo: string | React.ReactNode
  isLoading?: boolean
  isSuccess?: boolean
  isError?: boolean
  errorMessage?: string
  clearState: () => void
  children?: React.ReactNode
}

const AccountInfo = ({
  label,
  currentInfo,
  isLoading,
  isSuccess,
  isError,
  clearState,
  errorMessage = "An error occurred, please try again",
  children,
}: AccountInfoProps) => {
  const { state, close, toggle } = useToggleState()

  const handleToggle = () => {
    clearState()
    setTimeout(() => toggle(), 100)
  }

  useEffect(() => {
    if (isSuccess) {
      close()
    }
  }, [isSuccess, close])

  return (
    <div className="text-sm py-4 border-b border-neutral-100 last:border-0">
      <div className="flex items-center justify-between gap-x-4">
        <div className="flex flex-col">
          <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-1">
            {label}
          </span>
          <div className="text-sm font-semibold text-neutral-800">
            {typeof currentInfo === "string" ? (
              <span>{currentInfo}</span>
            ) : (
              currentInfo
            )}
          </div>
        </div>
        
        <div>
          <button
            type={state ? "reset" : "button"}
            onClick={handleToggle}
            className={clsx(
              "py-1.5 px-4 rounded-xl text-xs font-bold transition-colors w-[90px] text-center border",
              {
                "bg-neutral-50 text-neutral-500 border-neutral-200 hover:bg-neutral-100": state,
                "bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50": !state,
              }
            )}
          >
            {state ? "Cancel" : "Edit"}
          </button>
        </div>
      </div>

      {/* Success Notification */}
      <Disclosure>
        <Disclosure.Panel
          static
          className={clsx(
            "transition-all duration-300 ease-in-out overflow-hidden",
            {
              "max-h-[100px] opacity-100 mt-4": isSuccess,
              "max-h-0 opacity-0": !isSuccess,
            }
          )}
        >
          <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 text-xs font-semibold px-4 py-3 rounded-xl">
            {label} updated successfully
          </div>
        </Disclosure.Panel>
      </Disclosure>

      {/* Error Notification */}
      <Disclosure>
        <Disclosure.Panel
          static
          className={clsx(
            "transition-all duration-300 ease-in-out overflow-hidden",
            {
              "max-h-[100px] opacity-100 mt-4": isError,
              "max-h-0 opacity-0": !isError,
            }
          )}
        >
          <div className="bg-rose-50 text-rose-800 border border-rose-100 text-xs font-semibold px-4 py-3 rounded-xl">
            {errorMessage}
          </div>
        </Disclosure.Panel>
      </Disclosure>

      {/* Edit Panel Drawer */}
      <Disclosure>
        <Disclosure.Panel
          static
          className={clsx(
            "transition-all duration-300 ease-in-out overflow-hidden",
            {
              "max-h-[1000px] opacity-100 mt-4": state,
              "max-h-0 opacity-0": !state,
            }
          )}
        >
          <div className="bg-neutral-50/50 border border-neutral-100 rounded-2xl p-5 space-y-4">
            <div>{children}</div>
            <div className="flex justify-end pt-2">
              <Button
                isLoading={isLoading}
                className="w-full sm:max-w-[140px] rounded-xl font-bold text-xs"
                type="submit"
                style={{ backgroundColor: "#3D8B7A" }}
              >
                Save Changes
              </Button>
            </div>
          </div>
        </Disclosure.Panel>
      </Disclosure>
    </div>
  )
}

export default AccountInfo
