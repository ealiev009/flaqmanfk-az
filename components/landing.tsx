"use client";

import { About } from "@/components/about";
import { AgeGroups } from "@/components/age-groups";
import { Contacts } from "@/components/contacts";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Leadership } from "@/components/leadership";
import { Matches } from "@/components/matches";
import { TrialForm } from "@/components/trial-form";

export function Landing() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <AgeGroups />
        <Matches />
        <Leadership />
        <TrialForm />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}
