import heroImg from "../assets/heroImg.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative flex min-h-svh items-end overflow-hidden ">
      <img
        src={heroImg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-right"
      />
      {/* <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" /> */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#1b1d2b] to-transparent" />

      <div className="relative px-6 pb-16 text-[#f5efe6] md:px-16">
        {/* <p className="text-sm font-semibold">Aspiring</p>
        <p className="text-sm font-semibold">Software Engineer &amp; AI Engineer</p> */}
        <p className="font-['Inter','Inter_Fallback',sans-serif] text-[12.48px] font-normal leading-[18.72px] text-[rgba(245,239,230,0.88)]">
  Software Engineer &amp; AI Engineer
</p>


        <h1 className="mt-4 font-['Instrument_Serif'] text-6xl leading-none md:text-7xl lg:text-8xl">
          Rohan <em>Sahani</em>
        </h1>

        <p className="mt-4 max-w-xl">
          Building scalable applications and solving real problems.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-6 text-xs font-normal">
          <a href="#projects" className="rounded-sm bg-[#f5efe6] px-6 py-3 text-neutral-900 hover:bg-white">
            Explore my projects ↗
          </a>
          <a href="#contact" className="border-b p-2 border-[#d6a65d] ">
            Get in touch
          </a>
        </div>
      </div>
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-18 bg-gradient-to-b from-transparent via-[#161822]/75 to-[#181b28]"
      /> */}
    </section>
  );
};

export default Hero;