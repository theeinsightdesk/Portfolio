import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.brand} — Technology. Knowledge. Conversations.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/images/logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div tw="flex flex-col justify-between w-full h-full p-[72px] bg-[#012D3B] text-[#F6FBFB]">
        <img src={src} alt="" height={120} width={308} />
        <div tw="flex flex-col text-[104px] font-bold leading-[0.98] tracking-[-3px]">
          <div tw="flex">Technology<span tw="text-[#3EF7E9]">.</span></div>
          <div tw="flex">Knowledge<span tw="text-[#3EF7E9]">.</span></div>
          <div tw="flex">Conversations<span tw="text-[#3EF7E9]">.</span></div>
        </div>
      </div>
    ),
    size,
  );
}
