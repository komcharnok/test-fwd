import { useCallback, useState } from "react";
import { SystemConfig } from "@/common/types/common.type";
import { useModal } from "@/common/components/templates/modal/ModalContext";
import {
  getStepContent,
  getStepKey,
} from "@/feature/profile/sections/utils/claimTicket";
import MainContentModal from "../preClaimTicket/MainContentModal";
import GoogleCaptchaComponent from "../preClaimTicket/GoogleCaptchaComponent";

type ClaimTicketProps = {
  systemConfig: SystemConfig;
};

export default function ClaimTicket({ systemConfig }: ClaimTicketProps) {
  const { closeModal } = useModal();

  const [next, setNext] = useState<number>(1);
  const [selectMap, setSelectMap] = useState({
    source: [] as string[],
    artists: [] as string[],
  });
  const [tokenVerify, setTokenVerify] = useState<string | null>(null);

  const stepContent = getStepContent(next, systemConfig);
  const stepKey = getStepKey(next);

  const handleSelectValues = useCallback(
    (item: string) => {
      setSelectMap((prev) => {
        const currentList = prev[stepKey];

        const updated = currentList.includes(item)
          ? currentList.filter((i) => i !== item)
          : [...currentList, item];

        return {
          ...prev,
          [stepKey]: updated,
        };
      });
    },
    [stepKey],
  );

  const handleBack = useCallback(() => {
    setNext((prev) => prev - 1);
  }, []);

  const handelNext = useCallback(() => {
    setNext((prev) => prev + 1);
    if (next === 3 && tokenVerify) {
      return closeModal();
    }
  }, [closeModal, next, tokenVerify]);

  return (
    <MainContentModal
      index={next}
      title={stepContent.title}
      dataArray={stepContent.dataArray}
      selectList={selectMap[stepKey]}
      onNext={handelNext}
      onBack={handleBack}
      onSelectSurvey={handleSelectValues}
      customContent={
        next === 3 ? (
          <GoogleCaptchaComponent
            onVerify={(token: string | null) => {
              if (token) {
                setTokenVerify(token);
              }
            }}
          />
        ) : undefined
      }
    />
  );
}
