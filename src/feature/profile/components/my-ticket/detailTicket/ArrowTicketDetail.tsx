import Link from "next/link";
import Image from "next/image";

export default function ArrowTicketDetail() {
  return (
    <Link href="/portal/profile">
      <div className="fixed top-6 left-4 z-50 bg-white p-2 rounded-lg active:scale-95 transition-transform duration-200 cursor-pointer shadow-md">
        <div className="flex items-center gap-1.5">
          <Image
            src="/icons/arrow-left.svg"
            alt="arrow back"
            width={17}
            height={17}
          />
          <span className="custom-font-size-16 text-[#E1580E]">ย้อนกลับ</span>
        </div>
      </div>
    </Link>
  );
}
