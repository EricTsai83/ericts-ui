import Image from "next/image";

import { DoubleTapLike } from "@/registry/base/blocks/double-tap-like";

export default function Preview({
  presentation,
}: {
  presentation?: "inline" | "fullscreen";
}) {
  return (
    <DoubleTapLike
      className={
        presentation === "fullscreen"
          ? "max-w-[560px]"
          : "mt-8 max-w-[560px] sm:mt-3 lg:mt-0"
      }
      caption={
        <>
          <Image
            src="/images/moon-nap.svg"
            alt=""
            width={42}
            height={42}
            unoptimized
            className="size-[clamp(32px,8.5cqw,56px)] flex-none rounded-full border border-white/30 bg-black/40 p-[0.8cqw]"
          />
          <div>
            <strong className="font-semibold">Eric Tsai</strong>{" "}
            <span className="text-[0.93em] text-white/80">@ericts</span>
            <div>Last light over Guandu Bridge.</div>
          </div>
        </>
      }
    >
      <Image
        src="/images/guandu.webp"
        alt="A train passing Guandu Bridge at dusk"
        loading="eager"
        fill
        unoptimized
        draggable={false}
        className="object-cover object-[80%_center]"
      />
    </DoubleTapLike>
  );
}
