import React from "react";
import Hero from "../components/sections/home/Hero.jsx";
import SmarterWayToGrow from "../components/sections/home/SmarterWayToGrow.jsx";
import TrustQuote from "../components/sections/home/TrustQuote.jsx";
import WhatWeBuild from "../components/sections/home/WhatWeBuild.jsx";
import FocusedOnGrowth from "../components/sections/home/FocusedOnGrowth.jsx";
import BuiltForAdvisors from "../components/sections/home/BuiltForAdvisors.jsx";
import HowItWorks from "../components/sections/home/HowItWorks.jsx";
import ResultsCTA from "../components/sections/home/ResultsCTA.jsx";
import Footer from "../components/sections/home/Footer.jsx";
import Navbar from "../components/sections/home/Navbar.jsx";

export default function Home() {
	return (
		<>
			<Navbar />
			<div className="overflow-x-hidden">
				<Hero />
				<TrustQuote />
				<SmarterWayToGrow />
				<BuiltForAdvisors />
				<FocusedOnGrowth />
				<WhatWeBuild />
				<HowItWorks />
				<ResultsCTA />
				<Footer />
			</div>
		</>
	);
}
