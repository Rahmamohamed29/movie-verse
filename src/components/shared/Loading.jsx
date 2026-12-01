
const Loading = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#FFF0E8] dark:bg-[#241A2B] transition-colors duration-300">

      {/* Loading Spinner */}
      <div className="w-12 h-12 border-4 border-[#F0D8CC] dark:border-[#493747] border-t-[#FF8659] rounded-full animate-spin mb-5"></div>

      {/* Loading Text */}
      <p className="text-lg font-semibold tracking-widest text-[#241A2B] dark:text-[#FFF0E8]">
        LOADING...
      </p>

      <p className="text-sm text-[#725F69] dark:text-[#D0B9C1] mt-2">
        Preparing your Moviematic experience
      </p>

    </div>
  );
};

export default Loading;
