import {
  HeartIcon,
  SearchIcon,
  ShoppingCartIcon,
  UserIcon,
} from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const navigationItems = [
  { label: "Wall panel" },
  { label: "Moulding & accessories" },
  { label: "Outdoor" },
];

const userActions = [
  { icon: UserIcon, label: "Log in" },
  { icon: HeartIcon, label: "Wishlist" },
  { icon: ShoppingCartIcon, label: "Cart (0)" },
];

export const ProductFilterSection = (): JSX.Element => {
  return (
    <header className="flex flex-col items-center gap-3.5 relative self-stretch w-full flex-[0_0_auto]">
      <div className="inline-flex flex-col items-start gap-6 relative flex-[0_0_auto]">
        <div className="flex w-full max-w-[1136px] items-center gap-[140px] px-0 py-[15px] relative flex-[0_0_auto]">
          <div className="relative w-[280px] h-8">
            <div className="flex w-[282px] h-[34px] items-center gap-2 px-3 py-1.5 relative -top-px -left-px bg-white rounded border-[0.5px] border-solid border-neutral-400">
              <Input
                className="flex-1 border-0 p-0 h-auto bg-transparent [font-family:'Poppins',Helvetica] font-light text-neutral-400 text-xs tracking-[0] leading-[normal] placeholder:text-neutral-400"
                placeholder="What can we help you find?"
              />
              <SearchIcon className="w-[21px] h-[21px] text-neutral-400" />
            </div>
          </div>

          <img
            className="relative w-[280px] h-[51.89px]"
            alt="Logo"
            src="/figmaAssets/logo.png"
          />

          <nav className="flex items-center justify-end gap-8 relative flex-1 grow">
            {userActions.map((action, index) => (
              <Button
                key={index}
                variant="ghost"
                className="flex flex-col w-14 items-center justify-center gap-0.5 h-auto p-0 hover:bg-transparent"
              >
                <action.icon className="w-[22px] h-[22px] text-black" />
                <span className="[font-family:'Poppins',Helvetica] font-normal text-black text-sm text-center tracking-[0] leading-[normal]">
                  {action.label}
                </span>
              </Button>
            ))}
          </nav>
        </div>
      </div>

      <nav className="flex w-full items-center justify-around gap-8 px-0 py-2 relative flex-[0_0_auto] bg-black">
        <div className="flex w-full max-w-[1136px] items-start justify-between relative">
          {navigationItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              className="h-auto p-0 hover:bg-transparent"
            >
              <span className="[font-family:'Poppins',Helvetica] font-medium text-white text-sm text-center tracking-[0] leading-[normal]">
                {item.label}
              </span>
            </Button>
          ))}
        </div>
      </nav>
    </header>
  );
};
