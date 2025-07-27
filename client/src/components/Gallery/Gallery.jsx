import HeroSection from "../HeroSection";
import OurLatestVideo from "./OurLatestVideo";

const Gallery = () => {
  return (
    <div>
      <HeroSection
        title="Our Daily Podcast Videos Learn New Thing"
        subtitle="Our team helps companies develop their ideas into cutting-edge products that will cause customers to love and enjoy."
        bgImage="https://images.unsplash.com/photo-1528747008803-f9f5cc8f1a64?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        cta={false}
      />
      <OurLatestVideo />
    </div>
  );
};

export default Gallery;
