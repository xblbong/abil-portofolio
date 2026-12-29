import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Certificates | Sabilah Mudrikah",
  description:
    "Sertifikasi dan kredensial Sabilah Mudrikah — dari lisensi nasional hingga platform teknologi global.",
};

export default function CertificatesLayout({ children }: { children: ReactNode }) {
  return children;
}
