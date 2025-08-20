import React from "react";
import { useRoute, Link } from "wouter";
import { ArrowLeftIcon, HeartIcon, ShoppingCartIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ProductFilterSection } from "./sections/ProductFilterSection";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// Mock product data - this would normally come from API
const mockProducts = [
  {
    id: "JE21",
    title: "JE21",
    description: "WPC 3D Wall Panel",
    size: "W600mm*H9cm",
    images: [
      "/figmaAssets/rectangle-11.png",
      "/figmaAssets/rectangle-11-1.png",
      "/figmaAssets/rectangle-11-2.png",
    ],
    badge: null,
    material: "WPC (Wood-Plastic Composite)",
    function: "3D Wall Decoration",
    shape: "3D Textured",
    color: "Natural Wood Grain",
    thickness: "9cm",
    width: "600mm",
    installation: "Easy click-lock system",
    features: [
      "Waterproof and moisture resistant",
      "Easy to clean and maintain", 
      "Fire retardant properties",
      "Eco-friendly materials",
      "Long-lasting durability"
    ],
    price: "¥89.99",
    inStock: true
  },
  {
    id: "JF33",
    title: "JF33", 
    description: "WPC 3D Wall Panel",
    size: "W600mm*H9cm",
    images: [
      "/figmaAssets/rectangle-11-1.png",
      "/figmaAssets/rectangle-11.png",
      "/figmaAssets/rectangle-11-3.png",
    ],
    badge: { text: "HOT", color: "bg-[#df0951]" },
    material: "WPC (Wood-Plastic Composite)",
    function: "3D Wall Decoration",
    shape: "Geometric Pattern",
    color: "Dark Wood Texture",
    thickness: "9cm",
    width: "600mm", 
    installation: "Easy click-lock system",
    features: [
      "Premium texture finish",
      "Sound dampening properties",
      "Scratch resistant surface",
      "UV protection coating",
      "10-year warranty"
    ],
    price: "¥99.99",
    inStock: true
  }
];

const relatedProducts = [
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
];

export const ProductDetail = (): JSX.Element => {
  const [, params] = useRoute("/product/:id");
  const productId = params?.id;

  // Find product by ID
  const product = mockProducts.find(p => p.id === productId) || mockProducts[0];

  const [selectedImageIndex, setSelectedImageIndex] = React.useState(0);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Wall panel", href: "/wall-panel" },
    { label: "WPC Wall Panel", href: "/" },
    { label: product.title, href: `/product/${product.id}` },
  ];

  return (
    <div className="flex flex-col relative bg-white">
      <ProductFilterSection />

      <div className="flex flex-col items-center gap-6 relative w-full flex-[0_0_auto] px-4">
        {/* Breadcrumb */}
        <div className="flex w-full max-w-[1136px] items-center gap-3 relative flex-[0_0_auto]">
          <Breadcrumb>
            <BreadcrumbList>
              {breadcrumbItems.map((item, index) => (
                <React.Fragment key={`breadcrumb-detail-${item.href}-${index}`}>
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

        {/* Back Button */}
        <div className="flex w-full max-w-[1136px] items-center gap-3">
          <Link href="/">
            <Button
              variant="ghost"
              className="flex items-center gap-2 p-0 h-auto [font-family:'Poppins',Helvetica] font-normal text-black text-base hover:bg-transparent"
            >
              <ArrowLeftIcon className="w-5 h-5" />
              <span>Back to Products</span>
            </Button>
          </Link>
        </div>

        {/* Product Detail Content */}
        <div className="flex gap-8 w-full max-w-[1136px] relative">
          {/* Product Images */}
          <div className="flex flex-col gap-4 w-1/2">
            {/* Main Image */}
            <div className="relative">
              <img
                className="w-full h-[400px] object-cover rounded-lg border border-[#e7e7e7]"
                alt={product.title}
                src={product.images[selectedImageIndex]}
              />
              {product.badge && (
                <div
                  className={`absolute top-4 left-4 px-3 py-1.5 ${product.badge.color} rounded`}
                >
                  <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-sm leading-[18px]">
                    {product.badge.text}
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-2">
              {product.images.map((image, index) => (
                <img
                  key={`thumb-${index}`}
                  className={`w-20 h-20 object-cover rounded cursor-pointer border-2 ${
                    selectedImageIndex === index
                      ? "border-black"
                      : "border-[#e7e7e7] hover:border-gray-400"
                  }`}
                  alt={`${product.title} view ${index + 1}`}
                  src={image}
                  onClick={() => setSelectedImageIndex(index)}
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col gap-6 w-1/2">
            <div className="flex flex-col gap-4">
              <h1 className="[font-family:'Poppins',Helvetica] font-bold text-black text-3xl">
                {product.title}
              </h1>
              <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg">
                {product.description}
              </p>
              <div className="flex items-center gap-4">
                <span className="[font-family:'Poppins',Helvetica] font-bold text-black text-2xl">
                  {product.price}
                </span>
                <Badge
                  variant={product.inStock ? "default" : "secondary"}
                  className={`px-3 py-1 ${
                    product.inStock
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </Badge>
              </div>
            </div>

            {/* Product Specifications */}
            <div className="flex flex-col gap-4">
              <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-lg">
                Specifications
              </h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex justify-between">
                  <span className="[font-family:'Poppins',Helvetica] font-normal text-gray-600">Material:</span>
                  <span className="[font-family:'Poppins',Helvetica] font-normal text-black">{product.material}</span>
                </div>
                <div className="flex justify-between">
                  <span className="[font-family:'Poppins',Helvetica] font-normal text-gray-600">Function:</span>
                  <span className="[font-family:'Poppins',Helvetica] font-normal text-black">{product.function}</span>
                </div>
                <div className="flex justify-between">
                  <span className="[font-family:'Poppins',Helvetica] font-normal text-gray-600">Shape:</span>
                  <span className="[font-family:'Poppins',Helvetica] font-normal text-black">{product.shape}</span>
                </div>
                <div className="flex justify-between">
                  <span className="[font-family:'Poppins',Helvetica] font-normal text-gray-600">Color:</span>
                  <span className="[font-family:'Poppins',Helvetica] font-normal text-black">{product.color}</span>
                </div>
                <div className="flex justify-between">
                  <span className="[font-family:'Poppins',Helvetica] font-normal text-gray-600">Size:</span>
                  <span className="[font-family:'Poppins',Helvetica] font-normal text-black">{product.width} × {product.thickness}</span>
                </div>
                <div className="flex justify-between">
                  <span className="[font-family:'Poppins',Helvetica] font-normal text-gray-600">Installation:</span>
                  <span className="[font-family:'Poppins',Helvetica] font-normal text-black">{product.installation}</span>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="flex flex-col gap-4">
              <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-lg">
                Key Features
              </h3>
              <ul className="flex flex-col gap-2">
                {product.features.map((feature, index) => (
                  <li
                    key={`feature-${index}`}
                    className="flex items-center gap-2 [font-family:'Poppins',Helvetica] font-normal text-black text-sm"
                  >
                    <div className="w-2 h-2 bg-black rounded-full flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                className="flex-1 bg-black text-white hover:bg-gray-800 py-3 [font-family:'Poppins',Helvetica] font-medium"
                disabled={!product.inStock}
              >
                <ShoppingCartIcon className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                variant="outline"
                className="px-6 py-3 border-black hover:bg-gray-50"
              >
                <HeartIcon className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="flex flex-col gap-6 w-full max-w-[1136px] mt-12">
          <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-black text-2xl">
            Related Products
          </h2>
          <div className="grid grid-cols-4 gap-4">
            {relatedProducts.map((relatedProduct) => (
              <Link key={relatedProduct.id} href={`/product/${relatedProduct.id}`}>
                <Card className="border-[#e7e7e7] relative hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-0">
                    <img
                      className="w-full h-[200px] object-cover"
                      alt={relatedProduct.title}
                      src={relatedProduct.image}
                    />
                    <div className="flex flex-col gap-4 pt-4 pb-3 px-3">
                      <div className="flex flex-col gap-2">
                        <div className="flex flex-col gap-0.5">
                          <h4 className="[font-family:'Poppins',Helvetica] font-medium text-black text-lg text-center">
                            {relatedProduct.title}
                          </h4>
                          <p className="[font-family:'Poppins',Helvetica] font-normal text-black text-xs text-center">
                            {relatedProduct.description}
                          </p>
                        </div>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#555555] text-xs text-center">
                          Size: {relatedProduct.size}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                  {relatedProduct.badge && (
                    <div
                      className={`absolute top-0 left-0 px-2 py-1 ${relatedProduct.badge.color}`}
                    >
                      <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-xs leading-[18px]">
                        {relatedProduct.badge.text}
                      </span>
                    </div>
                  )}
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};