interface Props {
  show?: boolean;
  time: string;
}

export default function ReturnCountdownCard({ show, time }: Props) {
  if (!show) return null;

  const isExpired = time === "00:00";

  return (
    <div className="flex flex-col gap-1 bg-black/20 rounded-lg py-2 px-2 w-[250px] md:w-full md:h-full justify-center items-center md:p-1 md:mb-1">
      <div className="flex flex-col items-center w-full justify-center bg-white/50 rounded-lg p-1">
        <div>กรุณากลับเข้างานภายใน</div>

        <div>
          <span className={isExpired ? "text-red-500" : ""}>
            {time} นาที
          </span>
        </div>
      </div>
    </div>
  );
}
