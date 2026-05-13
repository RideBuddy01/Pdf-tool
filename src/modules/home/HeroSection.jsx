"use client";

import PageContainer from "@/components/layout/PageContainer";

export default function HeroSection() {
  return (
    <section className="pt-14 pb-6">
      <PageContainer>
        <div className="mx-auto max-w-[1100px] text-center">
          <h1
            className="
              mx-auto
              max-w-[1100px]
              text-[36px]
              sm:text-[46px]
              lg:text-[58px]
              leading-[1.08]
              font-[750]
              tracking-[-1.5px]
              text-[var(--heading)]
            "
          >
            Every tool you need to work with PDFs
            <br />
            in one place
          </h1>

          <p className="mx-auto mt-7 max-w-[860px] text-[18px] leading-[1.7] text-[var(--subtext)] sm:text-[20px]">
            Use fast, browser-based PDF tools with instant processing. No
            uploads to servers, no login, no storage — just simple and secure
            PDF utilities.
          </p>
        </div>
      </PageContainer>
    </section>
  );
}
