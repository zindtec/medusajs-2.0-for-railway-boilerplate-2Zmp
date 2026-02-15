"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { ArrowRightMini, Heart, ShoppingCart, User, XMark } from "@medusajs/icons"
import { Text, clx, useToggleState } from "@medusajs/ui"
import Image from "next/image"
import { Fragment } from "react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CountrySelect from "../country-select"
import LanguageSelect from "../language-select"
import { HttpTypes } from "@medusajs/types"
import { Locale } from "@lib/data/locales"

const SideMenuMainItems = {
  HOME: "/",
  STORE: "/store",
}

const SideMenuAccountItems = {
  Account: { href: "/account", Icon: User },
  Cart: { href: "/cart", Icon: ShoppingCart },
  Wishlist: { href: "/account", Icon: Heart },
} as const

export type NavLink = { label: string; href: string }

type SideMenuProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
  navLinks?: NavLink[]
}

const SideMenu = ({
  regions,
  locales,
  currentLocale,
  navLinks = [],
}: SideMenuProps) => {
  const countryToggleState = useToggleState()
  const languageToggleState = useToggleState()

  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <Popover.Button
                  data-testid="nav-menu-button"
                  className="relative h-full flex items-center justify-center transition-all ease-out duration-200 focus:outline-none hover:opacity-80 text-current"
                  aria-label="Open menu"
                >
                  <Image
                    src="/menu.svg"
                    alt="Menu"
                    width={24}
                    height={24}
                    className="w-6 h-6 p-[1px]"
                  />
                </Popover.Button>
              </div>

              {open && (
                <div
                  className="fixed inset-0 z-[50] bg-black/0 pointer-events-auto"
                  onClick={close}
                  data-testid="side-menu-backdrop"
                />
              )}

              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-out duration-150"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <PopoverPanel className="flex flex-col absolute w-full pr-4 sm:pr-0 sm:w-[336px] h-[850px] z-[51] inset-x-0 text-sm text-ui-fg-on-color m-2">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex flex-col w-[334px] h-[850px] bg-[rgba(3,7,18,0.6)] rounded-[30px] justify-between p-6 backdrop-blur-[13.8px]"
                  >
                    <div className="flex justify-end w-[289px]" id="xmark">
                      <button data-testid="close-menu-button" onClick={close}>
                        <XMark />
                      </button>
                    </div>
                    <ul className="flex flex-col gap-[15px] items-start justify-start overflow-y-auto w-[294px]">
                      {Object.entries(SideMenuMainItems).map(([name, href]) => (
                        <li key={name}>
                          <LocalizedClientLink
                            href={href}
                            className="text-[23px] leading-10 font-medium hover:text-ui-fg-disabled"
                            onClick={close}
                            data-testid={`${name.toLowerCase()}-link`}
                          >
                            {name}
                          </LocalizedClientLink>
                        </li>
                      ))}
                      {navLinks.map(({ label, href }) => (
                        <li key={label} className="text-[23px]">
                          <LocalizedClientLink
                            href={href}
                            className="text-[23px] leading-10 font-medium hover:text-ui-fg-disabled"
                            onClick={close}
                          >
                            {label}
                          </LocalizedClientLink>
                        </li>
                      ))}
                    </ul>
                    <div className="border-t border-ui-fg-border pt-6 mt-2 flex flex-col gap-[7px] w-[287px]">
                      {Object.entries(SideMenuAccountItems).map(([name, { href, Icon }]) => (
                        <LocalizedClientLink
                          key={name}
                          href={href}
                          className="flex items-center gap-3 text-[22px] leading-10 hover:text-ui-fg-disabled"
                          onClick={close}
                          data-testid={`${name.toLowerCase()}-link`}
                        >
                          <Icon className="!w-6 !h-6 shrink-0" />
                          {name}
                        </LocalizedClientLink>
                      ))}
                    </div>
                    <div className="flex flex-col gap-y-6 w-[291px]">
                      {!!locales?.length && (
                        <div
                          className="flex justify-between"
                          onMouseEnter={languageToggleState.open}
                          onMouseLeave={languageToggleState.close}
                        >
                          <LanguageSelect
                            toggleState={languageToggleState}
                            locales={locales}
                            currentLocale={currentLocale}
                          />
                          <ArrowRightMini
                            className={clx(
                              "transition-transform duration-150 -ml-0.5",
                              languageToggleState.state ? "-rotate-90" : ""
                            )}
                          />
                        </div>
                      )}
                      <div
                        className="flex justify-between"
                        onMouseEnter={countryToggleState.open}
                        onMouseLeave={countryToggleState.close}
                      >
                        {regions && (
                          <CountrySelect
                            toggleState={countryToggleState}
                            regions={regions}
                          />
                        )}
                        <ArrowRightMini
                          className={clx(
                            "transition-transform duration-150 -ml-[36px]",
                            countryToggleState.state ? "-rotate-90" : ""
                          )}
                        />
                      </div>
                      <Text className="flex justify-between txt-compact-small text-xs">
                        © {new Date().getFullYear()} BijouxLune Store. All rights
                        reserved.
                      </Text>
                    </div>
                  </div>
                </PopoverPanel>
              </Transition>
            </>
          )}
        </Popover>
      </div>
    </div>
  )
}

export default SideMenu
