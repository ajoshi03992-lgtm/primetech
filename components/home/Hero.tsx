import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="
      min-h-screen
      flex
      items-center
      relative
      "
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2000')",
        backgroundSize:"cover",
        backgroundPosition:"center"
      }}
    >

      <div className="absolute inset-0 bg-black/80"></div>

      <div className="section relative z-10 px-6 sm:px-8">
       <p className="gold uppercase tracking-[4px] sm:tracking-widest text-sm sm:text-base font-semibold">
          Premium Growth Agency
        </p>

       <h1
  className="
  text-5xl
  sm:text-6xl
  md:text-7xl
  lg:text-8xl
  font-black
  mt-6
  max-w-5xl
  leading-tight
  lg:leading-none
  "
>

          YOUR BUSINESS

          <br />

          DESERVES

          <span className="gold">
            {" "}MORE
          </span>

        </h1>

        <p
  className="
  text-base
  sm:text-lg
  lg:text-xl
  text-gray-300
  mt-8
  max-w-2xl
  leading-8
  "
>

          Websites. Branding.
          Restaurant Growth.
          Lead Generation.
          Automation.

        </p>

        <div
  className="
  flex
  flex-col
  sm:flex-row
  gap-5
  mt-12
  w-full
  sm:w-auto
  "
>

     <Link
    href="#contact"
    className="
relative
overflow-hidden
group
w-full
sm:w-auto
text-center
px-8
lg:px-10
py-4
lg:py-5
rounded-md
font-bold
text-black
bg-yellow-400
transition
duration-300
hover:scale-105
"
      >

    <span className="absolute inset-0 bg-yellow-300 group-hover:scale-110 transition duration-300"></span>

    <span className="relative z-10 flex items-center gap-3">
      GET STARTED →
    </span>

    </Link>

          <button
  className="
  border
  border-yellow-500
  w-full
  sm:w-auto
  px-8
  py-4
  rounded-lg
  hover:bg-yellow-500
  hover:text-black
  transition
  duration-300
  "
>
            <a 
            href="/services"
            >
              VIEW SERVICES
            </a>
          </button>
        </div>

      </div>

    </section>
  );
}