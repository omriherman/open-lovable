"use client";

import Link from "next/link";
import { useState } from "react";

import Globe from "./_svg/Globe";
import HeroInputSubmitButton from "./Button/Button";
import HeroInputTabsMobile from "./Tabs/Mobile/Mobile";
import HeroInputTabs from "./Tabs/Tabs";
import AsciiExplosion from "@/components/shared/effects/flame/ascii-explosion";
import { Endpoint } from "@/components/shared/Playground/Context/types";

export default function HeroInput() {
  const [tab, setTab] = useState<Endpoint>(Endpoint.Scrape);
  const [url, setUrl] = useState<string>("");

  return (
    <div className="max-w-[680px] mx-auto w-full z-[11] lg:z-[2] rounded-[24px] lg:-mt-76 transition-all duration-500 hover:scale-[1.02]">
      <div
        className="overlay bg-white/80 backdrop-blur-xl"
        style={{
          boxShadow:
            "0px 0px 60px 0px rgba(0, 0, 0, 0.04), 0px 100px 80px -20px rgba(0, 0, 0, 0.08), 0px 60px 60px -20px rgba(0, 0, 0, 0.05), 0px 40px 40px -20px rgba(0, 0, 0, 0.04), 0px 20px 30px -12px rgba(0, 0, 0, 0.03), 0px 0px 0px 1px rgba(0, 0, 0, 0.06), 0px 0px 0px 12px rgba(249, 249, 249, 0.5)",
        }}
      />

      <label className="p-20 flex gap-10 items-center w-full relative border-b border-black-alpha-5 group">
        <Globe />

        <input
          className="w-full bg-transparent text-[18px] text-accent-black placeholder:text-black-alpha-48 focus:outline-none transition-all"
          placeholder="https://example.com"
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              (
                document.querySelector(
                  ".hero-input-button",
                ) as HTMLButtonElement
              )?.click();
            }
          }}
        />
      </label>

      <div className="p-12 flex justify-between items-center relative">
        <HeroInputTabs
          setTab={setTab}
          tab={tab}
          allowedModes={[
            Endpoint.Scrape,
            Endpoint.Search,
            Endpoint.Map,
            Endpoint.Crawl,
          ]}
        />

        <HeroInputTabsMobile
          setTab={setTab}
          tab={tab}
          allowedModes={[
            Endpoint.Scrape,
            Endpoint.Search,
            Endpoint.Map,
            Endpoint.Crawl,
          ]}
        />

        <Link
          className="contents"
          href={`/playground?endpoint=${tab}&url=${url}&autorun=true`}
        >
          <HeroInputSubmitButton dirty={url.length > 0} />
        </Link>
      </div>

      <div className="h-248 top-84 cw-768 pointer-events-none absolute overflow-clip -z-10">
        <AsciiExplosion className="-top-200" />
      </div>
    </div>
  );
}
