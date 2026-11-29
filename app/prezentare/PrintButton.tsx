"use client";
import { Printer } from "lucide-react";

export function PrintButton() {
  return <button onClick={() => window.print()} className="btn btn-petrol"><Printer className="size-4" aria-hidden />Printează / salvează PDF</button>;
}
