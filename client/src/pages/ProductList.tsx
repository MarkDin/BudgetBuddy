import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ProductDisplaySection } from "./sections/ProductDisplaySection";
import { ProductFilterSection } from "./sections/ProductFilterSection";

export const ProductList = (): JSX.Element => {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Wall panel", href: "/wall-panel" },
    { label: "WPC Wall Panel", href: "/wall-panel/wpc" },
  ];

  return (
    <div className="flex flex-col relative bg-white">
      <ProductFilterSection />

      <div className="flex flex-col items-center gap-6 relative w-full flex-[0_0_auto]">
        <div className="flex w-[1136px] items-center gap-3 relative flex-[0_0_auto]">
          <Breadcrumb>
            <BreadcrumbList>
              {breadcrumbItems.map((item, index) => (
                <React.Fragment key={`breadcrumb-${item.href}-${index}`}>
                  <BreadcrumbItem>
                    <BreadcrumbLink
                      href={item.href}
                      className="[font-family:'Poppins',Helvetica] font-normal text-black text-sm text-center tracking-[0] leading-[normal]"
                    >
                      {item.label}
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  {index < breadcrumbItems.length - 1 && (
                    <BreadcrumbSeparator className="[font-family:'Poppins',Helvetica] font-normal text-black text-sm text-center tracking-[0] leading-[normal]">
                      &gt;
                    </BreadcrumbSeparator>
                  )}
                </React.Fragment>
              ))}
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <ProductDisplaySection />
      </div>

      <div className="inline-flex flex-col items-start gap-2.5 relative flex-[0_0_auto]">
        <img
          className="relative w-[1526px] h-[355px]"
          alt="Image"
          src="/figmaAssets/image-8.png"
        />
      </div>
    </div>
  );
};
