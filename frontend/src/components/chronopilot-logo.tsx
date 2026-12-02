import Image from "next/image";

export default function ChronoPilotLogo({
  className = "size-10",
}: {
  className?: string;
}) {
  return (
    <Image
      src="/icon.svg"
      alt="ChronoPilot logo"
      width={64}
      height={64}
      className={className}
    />
  );
}