"use client";
// TeamCard — wierne odwzorowanie stylu przebudzenieClaude2.html
//
// Kluczowe różnice względem poprzedniej wersji:
//   1. Overlay: rgba(26,18,36,.82) → prawie czarny z fioletowym tonem (jak oryginał)
//   2. Owal: gradient od --purple-mid do ciemnego #1a0d2e (bogaty, ciemny jak forest→sage)
//   3. Imię: var(--purple) — jak w oryginale --forest był kolorem marki dla imion
//   4. Specjalizacje: jeden span z "·" separatorem (a nie wiele spanów)

import React from "react";
import Image from "next/image";
import { urlFor } from "@/lib/sanity/client";

interface TeamMember {
  name: string;
  role: string;
  photo?: object;
  specializations?: string[];
}

const TeamCard = React.memo(function TeamCard({
  member,
}: {
  member: TeamMember;
  index: number;
}) {
  // Inicjały: pierwsza litera imienia + pierwsza litera nazwiska
  const parts = member.name.trim().split(" ");
  const initials = (
    (parts[0]?.[0] ?? "") + (parts[parts.length - 1]?.[0] ?? "")
  )
    .toUpperCase()
    .substring(0, 2);

  // Specjalizacje złączone " · " — jak w przebudzenieClaude2
  const specLabel = member.specializations?.slice(0, 2).join(" · ");

  return (
    // .team-card w globals.css: transition + hover translateY(-6px) + box-shadow
    <div
      className="team-card"
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "3px",
        background: "white",
      }}
    >
      {/* ── OBSZAR ZDJĘCIA (aspect-ratio 3/4) ─────────────────────────────── */}
      {/* Tło: bardzo delikatny gradient fiolet-pale → ciepłe beżowe fog
          Identyczna struktura jak .tc-av w oryginale (sage-p → cream-w)  */}
      <div
        style={{
          width: "100%",
          aspectRatio: "3 / 4",
          background:
            "linear-gradient(155deg, var(--purple-pale) 0%, var(--fog) 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {member.photo ? (
          <Image
            src={urlFor(member.photo).width(380).height(507).url()}
            alt={member.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            style={{ objectFit: "cover", filter: "saturate(0.88)" }}
          />
        ) : (
          /* Owalna forma z inicjałami — gdy brak zdjęcia w Sanity.
             Gradient: medium purple → bardzo ciemny indigo (jak sage → forest) */
          <div
            style={{
              width: "68%",
              height: "68%",
              borderRadius: "50% 50% 44% 44%",
              background:
                "linear-gradient(155deg, var(--purple-mid) 0%, #1a0d2e 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-display)",
              fontSize: "1.9rem",
              fontStyle: "italic",
              fontWeight: 300,
              color: "var(--amber-light)",
              userSelect: "none",
            }}
          >
            {initials}
          </div>
        )}

        {/* ── OVERLAY — PRAWIE CZARNY z delikatnym fioletowym odcieniem ───── */}
        {/* Identyczna struktura jak .tc-ov — pojawia się na hover przez CSS:
            .team-card:hover .team-card-overlay { opacity: 1 }             */}
        {/* KLUCZOWA ZMIANA: rgba(26,18,36,.82) zamiast rgba(116,67,151,.88)
            Oryginał używał rgba(26,46,38,.82) — prawie czarny z zielonym tonem.
            My używamy prawie czarnego z fioletowym tonem → ta sama elegancja. */}
        <div
          className="team-card-overlay"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(26,18,36,0.82) 0%, transparent 50%)",
            display: "flex",
            alignItems: "flex-end",
            padding: "1.3rem",
          }}
        >
          {specLabel && (
            <span
              style={{
                fontSize: "0.63rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--amber-light)",
                border: "1px solid rgba(228,187,148,0.38)",
                padding: "0.22rem 0.58rem",
                borderRadius: "2px",
                whiteSpace: "nowrap",
              }}
            >
              {specLabel}
            </span>
          )}
        </div>
      </div>

      {/* ── INFO: imię i rola ─────────────────────────────────────────────── */}
      {/* Imię w var(--purple) — jak w oryginale imiona były w var(--forest).
          Rola ucięta do 1 linii (overflow ellipsis) — w Sanity Studio
          ustaw krótki format, np. "Współwłaściciel · Psycholog"           */}
      <div style={{ padding: "1.1rem 1rem 1.3rem" }}>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1rem",
            fontWeight: 400,
            color: "var(--purple)",
            marginBottom: "0.22rem",
            lineHeight: 1.25,
          }}
        >
          {member.name}
        </div>
        <div
          title={member.role}
          style={{
            fontSize: "0.74rem",
            color: "var(--stone)",
            letterSpacing: "0.04em",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {member.role}
        </div>
      </div>
    </div>
  );
});

export default TeamCard;
