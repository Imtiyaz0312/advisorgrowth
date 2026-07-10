import React from "react";
import Hero from "../components/sections/landing/Hero.jsx";
import ModernInvestorJourney from "../components/sections/landing/ModernInvestorJourney.jsx";
import ThreeThings from "../components/sections/landing/ThreeThings.jsx";
import WhyStruggle from "../components/sections/landing/WhyStruggle.jsx";
import AdvisorGrowthFlywheel from "../components/sections/landing/AdvisorGrowthFlywheel.jsx";
import WhatAdvisorsDo from "../components/sections/landing/WhatAdvisorsDo.jsx";
import ImagineYourBusiness from "../components/sections/landing/ImagineYourBusiness.jsx";
import ReadyCTA from "../components/sections/landing/ReadyCTA.jsx";
import Footer from "../components/sections/landing/Footer.jsx";
import Navbar from "../components/sections/landing/Navbar.jsx";

export default function Landing() {
	return (
		<>
		<Navbar/>
			<div className="overflow-x-hidden">
				<Hero />
				<ModernInvestorJourney />
				<ThreeThings />
				<WhyStruggle />
			</div>
			<AdvisorGrowthFlywheel />
			<div className="overflow-x-hidden">
				<WhatAdvisorsDo />
				<ImagineYourBusiness />
				<ReadyCTA />
				<Footer />
			</div>
		</>
	);
}
