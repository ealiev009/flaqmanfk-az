"use client";

import { FormEvent, useState } from "react";
import { IconWhatsApp } from "@/components/icons";
import { useSite } from "@/components/site-provider";
import { ageGroups, whatsappUrl, type AgeId } from "@/lib/site";

export function TrialForm() {
  const { t, age, setAge, highlightAge } = useSite();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: string; age?: string; phone?: string }>({});

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { name?: string; age?: string; phone?: string } = {};
    if (name.trim().length < 2) nextErrors.name = t.form.errors.name;
    if (!age) nextErrors.age = t.form.errors.age;
    if (phone.replace(/\D/g, "").length < 7) nextErrors.phone = t.form.errors.phone;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !age) return;

    const range = t.groups.ages[age].range;
    const message = t.form.message
      .replace("{name}", name.trim())
      .replace("{age}", `${range} (${ageGroups.find((group) => group.id === age)?.code ?? age})`)
      .replace("{phone}", phone.trim());
    const url = whatsappUrl(message);
    const popup = window.open(url, "_blank", "noopener,noreferrer");
    if (!popup) window.location.href = url;
  };

  return (
    <section id="trial" className="scroll-mt-28 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-ink/50 uppercase">{t.form.eyebrow}</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink md:text-5xl">{t.form.title}</h2>
          <p className="mt-4 text-ink/70">{t.form.lead}</p>
          <p className="mt-6 text-sm leading-relaxed text-ink/50">{t.form.note}</p>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="rounded-3xl border border-black/8 bg-white p-5 shadow-[0_16px_40px_rgba(0,0,0,0.06)] md:p-8"
        >
          <div className="grid gap-5">
            <label className="grid gap-2 text-sm text-ink/75">
              {t.form.name}
              <input
                id="parent-name"
                name="parent"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t.form.namePlaceholder}
                className="rounded-2xl border border-black/10 bg-[#f6f6f6] px-4 py-3 text-base text-ink placeholder:text-ink/35"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "error-name" : undefined}
              />
              {errors.name && (
                <span id="error-name" className="text-sm text-[#9f1c1c]">
                  {errors.name}
                </span>
              )}
            </label>

            <label className="grid gap-2 text-sm text-ink/75">
              {t.form.age}
              <select
                name="age"
                value={age}
                onChange={(event) => setAge(event.target.value as AgeId | "")}
                className={`rounded-2xl border bg-[#f6f6f6] px-4 py-3 text-base text-ink ${
                  highlightAge ? "border-gold bg-carrot-soft ring-2 ring-gold" : "border-black/10"
                }`}
                aria-invalid={Boolean(errors.age)}
                aria-describedby={errors.age ? "error-age" : undefined}
              >
                <option value="">{t.form.agePlaceholder}</option>
                {ageGroups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.code} · {t.groups.ages[group.id].range}
                  </option>
                ))}
              </select>
              {errors.age && (
                <span id="error-age" className="text-sm text-[#9f1c1c]">
                  {errors.age}
                </span>
              )}
            </label>

            <label className="grid gap-2 text-sm text-ink/75">
              {t.form.phone}
              <input
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder={t.form.phonePlaceholder}
                className="rounded-2xl border border-black/10 bg-[#f6f6f6] px-4 py-3 text-base text-ink placeholder:text-ink/35"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "error-phone" : undefined}
              />
              {errors.phone && (
                <span id="error-phone" className="text-sm text-[#9f1c1c]">
                  {errors.phone}
                </span>
              )}
            </label>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-white transition hover:bg-carrot-hover"
          >
            <IconWhatsApp className="h-5 w-5" />
            {t.form.submit}
          </button>
        </form>
      </div>
    </section>
  );
}
