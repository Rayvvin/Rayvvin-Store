import { Disclosure } from "@headlessui/react"
import { useCheckout } from "@lib/context/checkout-context"
import clsx from "clsx"

type StepContainerProps = {
  index: number
  title: string
  closedState?: React.ReactNode
  children?: React.ReactNode
} & React.HTMLAttributes<HTMLDivElement>

const StepContainer = ({
  index,
  title,
  className,
  closedState,
  children,
  ...props
}: StepContainerProps) => {
  const {
    editAddresses: { state },
  } = useCheckout()
  
  return (
    <div className="mb-6">
      <div
        className={clsx(
          "bg-white border border-neutral-100 rounded-2xl overflow-hidden transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.01)]",
          className,
          {
            "opacity-40 pointer-events-none select-none": state,
          }
        )}
        {...props}
      >
        {/* Accordion Step Header */}
        <div className="px-6 py-5 border-b border-neutral-50 flex items-center justify-between">
          <div className="flex items-center gap-x-3">
            <span className="bg-[#3D8B7A]/10 text-[#3D8B7A] text-xs font-bold px-2 py-1 rounded-md">
              Step {index}
            </span>
            <h2 className="text-sm font-bold text-neutral-800 uppercase tracking-wide">
              {title}
            </h2>
          </div>
        </div>

        {/* Step Body Content Panels */}
        <Disclosure>
          <Disclosure.Panel
            static
            className={clsx(
              "transition-all duration-500 ease-in-out overflow-hidden bg-white",
              {
                "max-h-[9999px] opacity-100 p-6": !state,
                "max-h-0 opacity-0 p-0": state,
              }
            )}
          >
            {children}
          </Disclosure.Panel>
          <Disclosure.Panel
            static
            className={clsx(
              "transition-all duration-500 ease-in-out overflow-hidden bg-neutral-50/50",
              {
                "max-h-[9999px] opacity-100 p-6": state,
                "max-h-0 opacity-0 p-0": !state,
              }
            )}
          >
            {closedState}
          </Disclosure.Panel>
        </Disclosure>
      </div>
    </div>
  )
}

export default StepContainer
