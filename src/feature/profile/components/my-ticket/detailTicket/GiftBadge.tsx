import Image from "next/image";

type GiftStatus = "eligible" | "claimed";

interface Props {
  status: GiftStatus;
  className?: string;
}

export default function GiftBadge({ status, className = "" }: Props) {
  const isClaimed = status === "claimed";

  return (
    <div
      className={`
        absolute -top-10 -right-9
        flex h-[75px] w-[75px] flex-col items-center justify-center rounded-full border-2 font-bold
        ${
          isClaimed
            ? "border-white bg-[#1e2936] text-white pb-2"
            : "border-[#EE5817] bg-white text-[#EE5817]"
        }
        ${className}
      `}
    >
      <Image
        src={isClaimed ? "/icons/check_small.svg" : "/icons/gift.svg"}
        alt="gift status"
        width={isClaimed ? 35 : 30}
        height={isClaimed ? 35 : 30}
      />

      <span className="text-[8px] text-center">
        {isClaimed ? "รับ FWD Goodies Bag แล้ว" : "มีสิทธ์ FWD Goodies Bag"}
      </span>
    </div>
  );
}
