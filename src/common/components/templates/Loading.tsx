export default function LoadingComponent() {
  return (
    <div
      className=" fixed inset-0  backdrop-blur-sm z-[9999] bg-black/40 bg-opacity-80 flex items-center justify-center  overflow-hidden"
      style={{ backdropFilter: "blur(2px)" }}
    >
      <div className="absolute">
        <svg
          width="60"
          height="60"
          viewBox="0 0 60 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="animate-spin"
        >
          <path
            d="M30 7.5C42.4265 7.5 52.5 17.5736 52.5 30C52.5 42.4265 42.4265 52.5 30 52.5C17.5736 52.5 7.5 42.4265 7.5 30C7.5 17.5736 17.5736 7.5 30 7.5Z"
            stroke="white"
            strokeOpacity="0.4"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M30 7.5C42.4265 7.5 52.5 17.5736 52.5 30"
            stroke="white"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M37.8596 19.4294H37.1587C37.2768 19.3966 37.4005 19.389 37.5218 19.4069H37.8512C37.8532 19.4147 37.856 19.4222 37.8596 19.4294Z"
            fill="white"
          />
        </svg>
      </div>

      <div className="relative top-[2.2rem]">
        <svg
          width="60"
          height="60"
          viewBox="0 0 32 85"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        ></svg>
      </div>
    </div>
  );
}
