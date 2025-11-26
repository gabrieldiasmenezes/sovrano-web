"use client";
import { useState } from "react";

export default function useMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(v => !v);
  const close = () => setIsOpen(false);
  return { isOpen, toggle, close, setIsOpen };
}
