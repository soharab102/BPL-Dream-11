
import bannerImage from "../assets/banner-main.png";
import bgShadow from "../assets/bg-shadow.png";

const Banner = () => {
  return (
    <section
      className="max-w-[1500px] mx-auto mt-5 rounded-2xl bg-cover bg-center
      bg-no-repeat min-h-[250px] md:min-h-[350px]
      flex flex-col items-center justify-center text-center p-5 bg-black"
      style={{ backgroundImage: `url(${bgShadow})` }}
    >
      {/* Cricket Image */}
      <img
        src={bannerImage}
        alt="Cricket"
        className="w-28 md:w-38 object-contain mb-3"
      />

      {/* Heading */}
      <h1 className="text-white text-xl md:text-3xl font-bold mb-2">
        Assemble Your Ultimate Dream 11 Cricket Team
      </h1>

      {/* Subtitle */}
      <p className="text-gray-300 text-sm md:text-base mb-4">
        Beyond Boundaries Beyond Limits
      </p>

      {/* Button */}
      <button className="bg-lime-300 hover:bg-lime-400 text-black
        font-bold text-sm px-5 py-2 rounded-lg border-2
        border-lime-500 transition duration-300">
        Claim Free Credit
      </button>
    </section>
  );
};

export default Banner;



