"use client"

import { useAccount } from "@lib/context/account-context"
import AddressBook from "../components/address-book"
import AddAddress from "../components/address-card/add-address"

const AddressesTemplate = () => {
  const { customer, retrievingCustomer } = useAccount()

  if (retrievingCustomer || !customer) {
    return null
  }

  return (
    <div className="w-full px-4 md:px-6">
      <div className="mb-8 flex flex-col gap-y-2 pb-5 border-b border-neutral-100">
        <div className="flex w-full justify-between items-center">
          <h1 className="text-xl md:text-2xl font-black text-neutral-800 tracking-tight">Address Book</h1>
          <AddAddress />
        </div>
        <p className="text-xs md:text-sm text-neutral-500 leading-relaxed max-w-2xl">
          View and update your shipping addresses, you can add as many as you
          like. Saving your addresses will make them available during checkout.
        </p>
      </div>
      <AddressBook customer={customer} />
    </div>
  )
}

export default AddressesTemplate
