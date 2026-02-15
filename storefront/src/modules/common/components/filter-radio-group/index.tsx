"use client"

import {
  Popover,
  PopoverButton,
  PopoverPanel,
  Transition,
  useClose,
} from "@headlessui/react"
import { EllipseMiniSolid, ChevronDown } from "@medusajs/icons"
import { Label, RadioGroup, Text, clx } from "@medusajs/ui"
import { Fragment } from "react"

type FilterRadioGroupProps = {
  title: string
  items: {
    value: string
    label: string
  }[]
  value: any
  handleChange: (...args: any[]) => void
  layout?: "sidebar" | "inline"
  "data-testid"?: string
}

function SortDropdownOptions({
  items,
  value,
  dataTestId,
  handleChange,
}: {
  items: { value: string; label: string }[]
  value: string
  dataTestId?: string
  handleChange: (v: string) => void
}) {
  const close = useClose()
  return (
    <RadioGroup
      value={value}
      onValueChange={(v) => {
        handleChange(v)
        close()
      }}
      className="flex flex-col"
    >
      {items?.map((i) => (
        <label
          key={i.value}
          htmlFor={`${dataTestId}-${i.value}`}
          className={clx(
            "flex gap-x-2 items-center px-3 py-2 cursor-pointer text-left",
            "txt-compact-small hover:bg-ui-bg-subtle-hover",
            i.value === value && "bg-ui-bg-subtle text-ui-fg-base"
          )}
          data-testid="radio-label"
          data-active={i.value === value}
        >
          <RadioGroup.Item
            checked={i.value === value}
            className="hidden"
            id={`${dataTestId}-${i.value}`}
            value={i.value}
          />
          {i.value === value ? (
            <EllipseMiniSolid className="w-4 h-4 shrink-0 text-ui-fg-base" />
          ) : (
            <span className="w-4 shrink-0" aria-hidden />
          )}
          <span
            className={clx(
              "!txt-compact-small !transform-none flex-1",
              i.value === value ? "text-ui-fg-base" : "text-ui-fg-subtle"
            )}
          >
            {i.label}
          </span>
        </label>
      ))}
    </RadioGroup>
  )
}

const FilterRadioGroup = ({
  title,
  items,
  value,
  handleChange,
  layout = "sidebar",
  "data-testid": dataTestId,
}: FilterRadioGroupProps) => {
  const isInline = layout === "inline"
  const selectedItem = items?.find((i) => i.value === value)

  if (isInline) {
    return (
      <Popover className="relative">
        <PopoverButton
          className={clx(
            "flex flex-row items-center gap-x-2 rounded-md border border-transparent bg-ui-bg-subtle",
            "px-3 py-2 text-left txt-compact-small text-ui-fg-base",
            "hover:bg-ui-bg-subtle-hover hover:border-transparent cursor-pointer",
            "data-[headlessui-state=open]:bg-ui-bg-subtle-hover data-[headlessui-state=open]:border-transparent",
            "min-w-[140px] justify-between transition-colors duration-100",
            "outline-none ring-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
          )}
          data-testid={dataTestId}
        >
          <span className="text-ui-fg-muted">{title}</span>
          <span className="flex items-center gap-x-1.5">
            <span className="text-ui-fg-base truncate">
              {selectedItem?.label ?? title}
            </span>
            <ChevronDown className="w-4 h-4 text-ui-fg-muted shrink-0" />
          </span>
        </PopoverButton>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="opacity-0 translate-y-0.5"
          enterTo="opacity-100 translate-y-0"
          leave="transition ease-in duration-75"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 translate-y-0.5"
        >
          <PopoverPanel
            className="absolute right-0 top-full z-50 mt-1 w-full min-w-[200px] rounded-md border border-ui-border-base bg-white py-1 shadow-lg"
            data-testid="sort-dropdown-panel"
          >
            <SortDropdownOptions
              items={items}
              value={value}
              dataTestId={dataTestId}
              handleChange={handleChange}
            />
          </PopoverPanel>
        </Transition>
      </Popover>
    )
  }

  return (
    <div className="flex gap-x-3 flex-col gap-y-3">
      <Text className="txt-compact-small-plus text-ui-fg-muted">{title}</Text>
      <RadioGroup
        data-testid={dataTestId}
        onValueChange={handleChange}
        value={value}
      >
        {items?.map((i) => (
          <div
            key={i.value}
            className={clx("flex gap-x-2 items-center", {
              "ml-[-23px]": i.value === value,
            })}
          >
            {i.value === value && <EllipseMiniSolid />}
            <RadioGroup.Item
              checked={i.value === value}
              className="hidden peer"
              id={i.value}
              value={i.value}
            />
            <Label
              htmlFor={i.value}
              className={clx(
                "!txt-compact-small !transform-none text-ui-fg-subtle hover:cursor-pointer",
                {
                  "text-ui-fg-base": i.value === value,
                }
              )}
              data-testid="radio-label"
              data-active={i.value === value}
            >
              {i.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  )
}

export default FilterRadioGroup
