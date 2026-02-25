import { useModal } from "@/common/components/templates/modal/ModalContext";
import MainButton from "@/common/components/ui/MainButton";
import MainCheckbox from "@/common/components/ui/MainCheckbox";

interface MainContentModalProps {
  index: number;
  title: string;
  selectList: string[];
  dataArray: readonly string[];
  customContent?: React.ReactNode;
  onNext: () => void;
  onBack: () => void;
  onSelectSurvey: (item: string) => void;
}

// xs:px-0.5 sm:px-4

export default function MainContentModal({
  index,
  title,
  selectList,
  dataArray,
  customContent,
  onNext,
  onBack,
  onSelectSurvey,
}: MainContentModalProps) {
  const { closeModal } = useModal();

  return (
    <div className="bg-white w-full rounded-2xl">
      <div className="flex flex-col justify-center items-center">
        <h2 className="text-[#E87722] text-[22px] font-bold">
          กรุณาตอบคำถามให้ครบ ({index}/3)
        </h2>
        <p className="text-[16px] text-[#637381]">เพื่อลงทะเบียนรับสิทธิ์</p>
      </div>
      <div className="xs:bg-none sm:bg-[#F6F6F6]  py-4 flex flex-col  gap-2 rounded-2xl ">
        {/* <div className="w-[304px]">
        </div> */}
        <h2 className="text-[16px] text-[#637381] xs:px-0.5 sm:px-4  font-bold">
          {title}
        </h2>
        <p className="text-[#8899A8] xs:px-0.5 sm:px-4 ">
          {index === 3 ? "กรุณาเลือก" : "เลือกได้มากกว่า 1 คำตอบ"}
        </p>
        <div className="flex flex-col gap-2 px-4">
          {customContent ? (
            <div className="flex justify-center w-full">{customContent}</div>
          ) : (
            dataArray?.map((item) => (
              <MainCheckbox
                key={item}
                checked={selectList.includes(item)}
                onChange={() => onSelectSurvey(item)}
              >
                {item}
              </MainCheckbox>
            ))
          )}
        </div>
      </div>

      <div className={`flex gap-4 justify-center mt-4`}>
        <MainButton
          type="button"
          mode="secondary"
          label={index === 1 ? "ยกเลิก" : "ย้อนกลับ"}
          classNames={
            index === 1
              ? `md:w-[100px]`
              : "xs:w-[160px] sm:w-[200px] md:w-[250px]"
          }
          onClick={() => {
            if ([1, 4].includes(index)) {
              return closeModal();
            } else {
              onBack();
            }
          }}
        />
        <div className="w-screen">
          <MainButton
            type="button"
            mode="primary"
            label={`ถัดไป `}
            classNames={`w-[100%] text-black`}
            disabled={selectList.length === 0}
            onClick={onNext}
          />
        </div>
      </div>
    </div>
  );
}
