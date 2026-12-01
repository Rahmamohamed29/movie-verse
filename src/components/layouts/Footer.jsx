
const Footer = () => {
  return (
    <footer className="bg-[#FFF0E8] dark:bg-[#241A2B] text-[#725F69] dark:text-[#D0B9C1] py-6 border-t border-[#F0D8CC] dark:border-[#493747] transition-colors duration-300">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm tracking-wide">
          {/* تحديث السنة تلقائيا */}
          &copy; {new Date().getFullYear()}{" "}
          <span className="text-[#241A2B] dark:text-[#FFF0E8] font-semibold">
            MovieVerse
          </span>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
