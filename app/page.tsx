import Image from "next/image";
import BentoGrid from "./components/BentoGrid";
import Navbar from "./components/Navbar";
export default function Home() {
  return (
    <>
      <Navbar />
      <BentoGrid />
    </>
  );
}
