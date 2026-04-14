import { useState } from "react";
import HeroBanner from "../components/home/HeroBanner";
import LiveMatchesCarousel from "../components/home/LiveMatchesCarousel";
import TrendingVideos from "../components/home/TrendingVideos";
import LatestNewsSection from "../components/home/LatestNewsSection";
import SportFilter from "../components/shared/SportFilter";
import DownloadCTA from "../components/home/DownloadCTA";
import AdBanner from "../components/shared/AdBanner";

export default function Home() {
  const [sport, setSport] = useState("all");

  return (
    <div className="pb-12">
      <HeroBanner />
      <div className="px-4 lg:px-6 space-y-8 mt-6">
        <SportFilter selected={sport} onSelect={setSport} />
        <LiveMatchesCarousel />
        <AdBanner />
        <TrendingVideos />
        <LatestNewsSection />
        <DownloadCTA />
      </div>
    </div>
  );
}