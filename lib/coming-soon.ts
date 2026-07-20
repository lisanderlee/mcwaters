/** Coming soon is ON by default. Set NEXT_PUBLIC_COMING_SOON=false to show the full site. */
export function isComingSoon(): boolean {
  return process.env.NEXT_PUBLIC_COMING_SOON !== "false";
}

export const comingSoonContactEmail = "christine@mcwaters.co";
