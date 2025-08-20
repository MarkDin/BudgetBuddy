import {
  ArrowUpDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FilterIcon,
} from "lucide-react";
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Separator } from "@/components/ui/separator";

const materialTags = [
  ["PS", "PS 喷泥", "实木包浆", "MDF"],
  ["实木喷漆", "铝合金"],
];

const functionTags = [["Picture framer", "相框", "镜框"], ["婚纱框"]];

const shapeTags = [
  ["Flat", "L frame", "Triangle"],
  ["波纹", "内衬线条", "外弧"],
  ["内凹", "其他"],
];

const colorTags = [
  ["Whilte", "Black", "Colorful"],
  ["浅木纹", "深木纹", "水彩木纹"],
  ["金色", "银色", "古铜色", "混搭色"],
  ["石纹", "皮纹", "布纹"],
];

const products = [
  {
    id: "JE21",
    title: "JE21",
    description: "WPC 3D Wall Panel",
    size: "W600mm*H9cm",
    image: "/figmaAssets/rectangle-11.png",
    badge: null,
  },
  {
    id: "JF33",
    title: "JF33",
    description: "WPC 3D Wall Panel",
    size: "W600mm*H9cm",
    image: "/figmaAssets/rectangle-11-1.png",
    badge: { text: "HOT", color: "bg-[#df0951]" },
  },
  {
    id: "JE53",
    title: "JE53",
    description: "WPC 3D Wall Panel",
    size: "W600mm*H9cm",
    image: "/figmaAssets/rectangle-11-2.png",
    badge: null,
  },
  {
    id: "JF71",
    title: "JF71",
    description: "WPC 3D Wall Panel",
    size: "W600mm*H9cm",
    image: "/figmaAssets/rectangle-11-3.png",
    badge: null,
  },
  {
    id: "JE21-2",
    title: "JE21",
    description: "MDF Skirting Board",
    size: "W600mm*H9cm",
    image: "/figmaAssets/rectangle-11-8.png",
    badge: { text: "NEW", color: "bg-[#0866d9]" },
  },
  {
    id: "JE21-3",
    title: "JE21",
    description: "PVC Reducer",
    size: "W600mm*H9cm",
    image: "/figmaAssets/rectangle-11-9.png",
    badge: null,
  },
  {
    id: "JE21-4",
    title: "JE21",
    description: "PS Wall Moulding",
    size: "W600mm*H9cm",
    image: "/figmaAssets/rectangle-11-10.png",
    badge: { text: "NEW", color: "bg-[#0866d9]" },
  },
  {
    id: "JE21-5",
    title: "JE21",
    description: "WPC 3D Wall Panel",
    size: "W600mm*H9cm",
    image: "/figmaAssets/rectangle-11-11.png",
    badge: null,
  },
  {
    id: "JE21-6",
    title: "JE21",
    description: "MDF Skirting Board",
    size: "W600mm*H9cm",
    image: "/figmaAssets/rectangle-11-8.png",
    badge: { text: "NEW", color: "bg-[#0866d9]" },
  },
  {
    id: "JE21-7",
    title: "JE21",
    description: "PVC Reducer",
    size: "W600mm*H9cm",
    image: "/figmaAssets/rectangle-11-9.png",
    badge: null,
  },
  {
    id: "JE21-8",
    title: "JE21",
    description: "PS Wall Moulding",
    size: "W600mm*H9cm",
    image: "/figmaAssets/rectangle-11-10.png",
    badge: null,
  },
  {
    id: "JE21-9",
    title: "JE21",
    description: "WPC 3D Wall Panel",
    size: "W600mm*H9cm",
    image: "/figmaAssets/rectangle-11-11.png",
    badge: null,
  },
];

const paginationItems = [
  { page: 1, active: true, id: 'page-1' },
  { page: 2, active: false, id: 'page-2' },
  { page: 3, active: false, id: 'page-3' },
  { page: 4, active: false, id: 'page-4' },
  { page: 5, active: false, id: 'page-5' },
  { type: "ellipsis", id: 'ellipsis-1' },
  { page: 33, active: false, id: 'page-33' },
];

export const ProductDisplaySection = (): JSX.Element => {
  return (
    <section className="flex flex-col gap-4 w-full">
      {/* Header Controls */}
      <div className="flex items-end justify-center gap-3 w-full">
        <div className="flex items-center gap-4 flex-1">
          <Button
            variant="ghost"
            className="flex items-center gap-1 p-0 h-auto [font-family:'Poppins',Helvetica] font-normal text-black text-base"
          >
            <FilterIcon className="w-[22px] h-[22px]" />
            <span>FilterIcon</span>
            <ChevronRightIcon className="w-6 h-6" />
          </Button>

          <div className="flex-1 [font-family:'Poppins',Helvetica] font-normal text-black text-sm">
            Total products: 102
          </div>
        </div>

        <Button
          variant="outline"
          className="flex items-center gap-[5px] px-3 py-2 h-auto border-[#d7d7d7]"
        >
          <span className="[font-family:'Poppins',Helvetica] font-normal text-[#121212] text-xs">
            Sort by
          </span>
          <ArrowUpDownIcon className="w-3.5 h-3.5" />
        </Button>
      </div>

      {/* Main Content */}
      <div className="flex gap-4 w-full">
        {/* Sidebar Filters */}
        <aside className="w-[272px] pt-1.5 bg-white">
          <div className="flex flex-col gap-6 h-[1076px]">
            {/* Material FilterIcon */}
            <div className="flex flex-col gap-3">
              <h3 className="[font-family:'Poppins',Helvetica] font-normal text-black text-sm">
                Material
              </h3>
              <div className="flex flex-col gap-2">
                {materialTags.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex gap-2 flex-wrap">
                    {row.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="px-2.5 py-1 bg-neutral-100 text-black [font-family:'Poppins',Helvetica] font-normal text-xs leading-[22px] hover:bg-neutral-200 cursor-pointer"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <Separator className="h-px" />

            {/* Function FilterIcon */}
            <div className="flex flex-col gap-3">
              <h3 className="[font-family:'Poppins',Helvetica] font-normal text-black text-sm">
                Function
              </h3>
              <div className="flex flex-col gap-2">
                {functionTags.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex gap-2 flex-wrap">
                    {row.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="px-2.5 py-1 bg-neutral-100 text-black [font-family:'Poppins',Helvetica] font-normal text-xs leading-[22px] hover:bg-neutral-200 cursor-pointer"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <Separator className="h-px" />

            {/* Shape FilterIcon */}
            <div className="flex flex-col gap-3">
              <h3 className="[font-family:'Poppins',Helvetica] font-normal text-black text-sm">
                Shape
              </h3>
              <div className="flex flex-col gap-2">
                {shapeTags.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex gap-2 flex-wrap">
                    {row.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="px-2.5 py-1 bg-neutral-100 text-black [font-family:'Poppins',Helvetica] font-normal text-xs leading-[22px] hover:bg-neutral-200 cursor-pointer"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <Separator className="h-px" />

            {/* Color FilterIcon */}
            <div className="flex flex-col gap-3">
              <h3 className="[font-family:'Poppins',Helvetica] font-normal text-black text-sm">
                Color
              </h3>
              <div className="flex flex-col gap-2">
                {colorTags.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex gap-2 flex-wrap">
                    {row.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="px-2.5 py-1 bg-neutral-100 text-black [font-family:'Poppins',Helvetica] font-normal text-xs leading-[22px] hover:bg-neutral-200 cursor-pointer"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <Separator className="h-px" />

            {/* Size FilterIcon */}
            <div className="flex flex-col gap-3">
              <h3 className="[font-family:'Poppins',Helvetica] font-normal text-black text-sm">
                Size
              </h3>
              <div className="flex gap-4">
                <Input
                  placeholder="Input width"
                  className="flex-1 px-3 py-2 border-[#d7d7d7] [font-family:'Poppins',Helvetica] font-normal text-[#9a9a9a] text-xs text-center"
                />
                <Input
                  placeholder="Input height"
                  className="flex-1 px-3 py-2 border-[#d7d7d7] [font-family:'Poppins',Helvetica] font-normal text-[#9a9a9a] text-xs text-center"
                />
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          <div className="flex flex-col gap-[42px]">
            {/* Product Grid */}
            <div className="flex flex-col gap-[22px]">
              {/* Grid Rows */}
              {[0, 1, 2].map((rowIndex) => (
                <div key={rowIndex} className="grid grid-cols-4 gap-4 relative">
                  {products
                    .slice(rowIndex * 4, (rowIndex + 1) * 4)
                    .map((product, colIndex) => (
                      <Card
                        key={product.id}
                        className="border-[#e7e7e7] relative cursor-pointer hover:shadow-lg transition-shadow"
                        onClick={() => window.location.href = `/product/${product.id}`}
                      >
                        <CardContent className="p-0">
                          <img
                            className="w-full h-[200px] object-cover"
                            alt={product.title}
                            src={product.image}
                          />
                          <div className="flex flex-col gap-4 pt-4 pb-3 px-3">
                            <div className="flex flex-col gap-2">
                              <div className="flex flex-col gap-0.5">
                                <h4 className="[font-family:'Poppins',Helvetica] font-medium text-black text-lg text-center">
                                  {product.title}
                                </h4>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-black text-xs text-center">
                                  {product.description}
                                </p>
                              </div>
                              <p className="[font-family:'Poppins',Helvetica] font-normal text-[#555555] text-xs text-center">
                                Size: {product.size}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                        {product.badge && (
                          <div
                            className={`absolute top-0 left-0 px-2 py-1 ${product.badge.color}`}
                          >
                            <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-xs leading-[18px]">
                              {product.badge.text}
                            </span>
                          </div>
                        )}
                      </Card>
                    ))}
                </div>
              ))}
            </div>

            {/* Pagination */}
            <Pagination className="flex justify-center">
              <PaginationContent className="flex items-center gap-1.5">
                <PaginationPrevious className="w-[15px] h-[15px] p-0">
                  <ChevronLeftIcon className="w-[15px] h-[15px]" />
                </PaginationPrevious>

                {paginationItems.map((item) =>
                  item.type === "ellipsis" ? (
                    <PaginationEllipsis
                      key={item.id}
                      className="w-[22px] h-[22px] flex items-center justify-center"
                    >
                      <span className="[font-family:'Poppins',Helvetica] font-normal text-black text-xs leading-3">
                        ...
                      </span>
                    </PaginationEllipsis>
                  ) : (
                    <PaginationItem key={item.id}>
                      <PaginationLink
                        className={`w-[22px] h-[22px] flex items-center justify-center rounded-[40px] ${
                          item.active
                            ? "bg-black text-white"
                            : "bg-transparent text-black hover:bg-neutral-100"
                        }`}
                      >
                        <span className="[font-family:'Poppins',Helvetica] font-normal text-xs">
                          {item.page}
                        </span>
                      </PaginationLink>
                    </PaginationItem>
                  ),
                )}

                <PaginationNext className="w-[15px] h-[15px] p-0">
                  <ChevronRightIcon className="w-[15px] h-[15px]" />
                </PaginationNext>
              </PaginationContent>
            </Pagination>
          </div>
        </main>
      </div>
    </section>
  );
};
