import { prisma } from "./prisma";

export async function createProducts() {
  return await prisma.product.createMany({
    data: [
      {
        name: "Mechanical Keyboard",
        price: 3499,
        description: "RGB mechanical keyboard with blue switches",
      },
      {
        name: "Gaming Mouse",
        price: 1299,
        description: "Lightweight gaming mouse with 16000 DPI",
      },
      {
        name: "27-inch Monitor",
        price: 8999,
        description: "Full HD IPS monitor with 144Hz refresh rate",
      },
      {
        name: "Laptop Stand",
        price: 799,
        description: "Adjustable aluminum laptop stand",
      },
      {
        name: "USB-C Hub",
        price: 1499,
        description: "7-in-1 USB-C hub for laptops",
      },
      {
        name: "Wireless Headphones",
        price: 2599,
        description: "Noise cancelling Bluetooth headphones",
      },
      {
        name: "Smartphone Holder",
        price: 299,
        description: "Adjustable phone holder for desk setup",
      },
      {
        name: "Webcam",
        price: 1899,
        description: "1080p webcam for meetings and streaming",
      },
      {
        name: "Portable SSD",
        price: 4999,
        description: "1TB high-speed external SSD storage",
      },
      {
        name: "Gaming Chair",
        price: 6999,
        description: "Ergonomic gaming chair with lumbar support",
      },
    ],
  });
}

export async function getAllProducts() {
  return await prisma.product.findMany();
}

export async function getProductById(id: number) {
  return await prisma.product.findUnique({
    where: { id },
  });
}
