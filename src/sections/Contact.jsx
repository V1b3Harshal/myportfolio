import { useGSAP } from "@gsap/react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import Marquee from "../components/Marquee";
import { socials } from "../constants";
import gsap from "gsap";

const Contact = () => {
  const text = `Got a question or a project idea?
We’d love to hear from you and bring it to life!`;

  const items = [
    "just imagine, I code",
    "you dream it, I build it",
    "ideas in, apps out",
    "your vision, my mission",
    "sketch to screen, fast",
  ];

  useGSAP(() => {
    gsap.from(".social-link", {
      y: 100,
      opacity: 0,
      delay: 0.5,
      duration: 1,
      stagger: 0.3,
      ease: "back.out",
      scrollTrigger: { trigger: ".social-link" },
    });
  }, []);

  return (
    <section
      id="contact"
      className="flex flex-col justify-between min-h-screen bg-black"
    >
      <div className="flex flex-col justify-center flex-1 px-6 lg:px-10">
        <AnimatedHeaderSection
          subTitle="You Dream It, I Code it"
          title="Contact"
          text={text}
          textColor="text-white"
          withScrollTrigger={true}
        />

        <div className="social-block flex flex-col gap-8 uppercase text-white font-light lg:text-2xl text-xl">
          <div className="social-link">
            <h2>E-mail</h2>
            <div className="w-full h-px my-2 bg-white/30" />
            <p className="tracking-wider lowercase">hraj1137@gmail.com</p>
          </div>
          <div className="social-link">
            <h2>Phone</h2>
            <div className="w-full h-px my-2 bg-white/30" />
            <p className="tracking-wider lowercase">+91 8340407093</p>
          </div>
          <div className="social-link">
            <h2>Social Media</h2>
            <div className="w-full h-px my-2 bg-white/30" />
            <div className="flex flex-wrap gap-2">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="text-xs md:text-sm uppercase tracking-widest hover:text-white/80 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {"{ "}{social.name}{" }"}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div>
        <Marquee items={items} className="text-white bg-black" />
      </div>
    </section>
  );
};

export default Contact;
