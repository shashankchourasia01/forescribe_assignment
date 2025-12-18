import CardGrid from "@/components/CardGrid";
import LoginModal from "@/components/LoginModal";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b0b0f]">
      <CardGrid />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Center modal */}
      <div className="relative flex min-h-screen items-center justify-center">
        <LoginModal />
      </div>
    </main>
  );
}
