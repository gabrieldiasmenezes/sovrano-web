"use client";
import { Menu, X } from "lucide-react";

type Props = {
  isOpen: boolean;
  toggle: () => void;
  className?: string;
};

export default function MobileMenuButton({ isOpen, toggle, className = "" }: Props) {
  return (
    <button className={className} onClick={toggle} aria-label="Toggle menu">
      {isOpen ? <X size={28} /> : <Menu size={28} />}
    </button>
  );
}
