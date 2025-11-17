import { ReactNode } from "react";
import NavBar from "@/components/NavBar";

type LayoutProps = {
  children: ReactNode;
};
export default function Layout({ children }: LayoutProps) {
  return (
    <main>
      <NavBar />
      {children}
    </main>
  );
}
