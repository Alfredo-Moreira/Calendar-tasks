"use client";

import { useState } from "react";
import Header from "./header";
import Hero from "./hero";
import StatsSection from "./stats-section";
import Footer from "./footer";
import LoginModal from "./login-modal";

export default function LandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="flex min-h-dvh flex-col">
      <Header onOpenModal={openModal} />
      <main className="flex-1">
        <Hero onOpenModal={openModal} />
        <StatsSection />
      </main>
      <Footer />
      <LoginModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
