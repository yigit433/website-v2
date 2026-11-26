"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import useSWR from "swr";
import Config from "@/yigit433.config";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

function getNestedValue<T>(
  obj: Record<string, unknown>,
  path: string
): T | undefined {
  return path.split('.').reduce<unknown>((acc, part) => {
    if (typeof acc === 'object' && acc !== null && part in acc) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj) as T | undefined;
}

function isRemoteUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

interface RemoteData {
  [key: string]: unknown;
}

type HeroImageProps = {
  /** Size (and optionally radius) classes for the avatar frame. */
  className?: string;
  /** `sizes` hint for next/image; keep in sync with `className`. */
  sizes?: string;
};

export default function HeroImage({
  className = "h-56 w-56 md:h-64 md:w-64",
  sizes = "(min-width: 768px) 256px, 224px",
}: HeroImageProps = {}) {
  const [finalImageUrl, setFinalImageUrl] = useState<string | null>(null);

  const profileSrc = Config.profilePicture.src;
  const fieldPath = Config.profilePicture.field;
  const isRemote = Boolean(profileSrc && isRemoteUrl(profileSrc));

  const { data } = useSWR<RemoteData>(
    isRemote ? profileSrc : null,
    fetcher
  );

  useEffect(() => {
    // Remote: wait for SWR to return data, then pluck the field
    if (isRemote) {
      if (data && fieldPath) {
        const extracted = getNestedValue<string>(data, fieldPath);
        if (extracted) setFinalImageUrl(extracted);
      }
      return;
    }

    // Local: use the path as-is, ensuring a leading slash
    if (profileSrc) {
      setFinalImageUrl(
        profileSrc.startsWith("/") ? profileSrc : `/${profileSrc}`
      );
    }
  }, [data, profileSrc, isRemote, fieldPath]);

  return (
    <div
      id="hero-avatar"
      className={`relative shrink-0 ${className} rounded-2xl overflow-hidden ring-1 ring-[color:var(--card-border)] shadow-[var(--shadow-lg)] ${
        finalImageUrl ? "" : "animate-pulse bg-[color:var(--card-bg)]"
      }`}
    >
      {finalImageUrl && (
        <Image
          src={finalImageUrl}
          alt="Profile Picture"
          fill
          className="object-cover"
          sizes={sizes}
          priority
        />
      )}
    </div>
  );
}