import { UserData } from "../../sections/types/profile.type";

export function UserInfo({ data }: { data: UserData | null }) {
  if (!data) return null;

  return (
    <div className="flex flex-col gap-4 text-[#637381] text-[15px]">
      <h2 className="text-black text-[15px] font-bold">ข้อมูลส่วนตัว</h2>
      <div className="flex justify-between items-center">
        <p>ชื่อ-นามสกุล</p>
        <p className="text-black">
          {data.first_name} {data.last_name}
        </p>
      </div>
      <div className="flex justify-between items-center">
        <p>หมายเลขโทรศัพท์</p>
        <p className="text-black">{data.phone_number}</p>
      </div>
    </div>
  );
}
