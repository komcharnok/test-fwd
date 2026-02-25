"use client";

import LoadingComponent from "@/common/components/templates/Loading";
import { useSelector } from "@/common/redux/hooks";
import { loadingSelector } from "@/common/redux/slice/loading.slice";

export default function PagesLayout({
  children,
}: Readonly<React.PropsWithChildren>) {
  const { loading } = useSelector(loadingSelector);
  console.log(`object`)

  return (
    <>
      {loading ? <LoadingComponent /> : null}
      <main className="bg-red-300 w-full max-w-[540px] md:max-w-[1024px] mx-auto">
      {/* <main className="bg-gradient-to-b from-primary to-primaryDark w-full max-w-[540px] md:max-w-[1024px] mx-auto"> */}
        {children}
      </main>
    </>
  );
}
