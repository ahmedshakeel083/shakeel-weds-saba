'use client';
import Typewriter from "./typewriter";
import { useEffect, useState } from "react";
import BottomToTopAnimate from "./BottomToTopAnimate";

export default function Content(){
	const [sectionOne, setSectionOne] = useState(true);
	const [sectionTwo, setSectionTwo] = useState(false);
	
	useEffect(() => {
		const timer  = setTimeout(() => {
			setSectionTwo(true);
			setSectionOne(false);
		}, 8000)
		return () => clearTimeout(timer)
	}, []);

	return (
		<div className="flex items-center justify-center flex-col h-full w-full">
			{sectionOne && (<Typewriter
				className="text-center font-tangerine text-2xl sm:text-[28px] text-[#6c87ad] leading-[1.2] mb-3 sm:mb-5"
				text="&quot;By the will of Allah, united in this Dunya and bound eternally in the Akhirah&quot;"
			/>)}
			{sectionTwo && (
				<>
					<BottomToTopAnimate className="text-center font-tangerine text-2xl sm:text-[28px] text-[#6c87ad] leading-[1.2] mb-3 sm:mb-5">
						<>&quot;By the will of Allah, united in this Dunya and bound eternally in the Akhirah&quot;</>
					</BottomToTopAnimate>
					<BottomToTopAnimate className="text-center font-cinzel leading-[1.5] text-base sm:text-2xl text-[#6c87ad] mb-5 sm:mb-10">
						<>In the name of Allah, the most beneficient & most merciful, Mrs. & Mr. Sirajuddin Qureshi request the honour of your presence at the Wedding ceremony of their Son</>
					</BottomToTopAnimate>
					<BottomToTopAnimate className="flex flex-col items-center justify-center gap-5 font-tangerine text-4xl text-[#6c87ad] mb-5 sm:mb-10 text-center">
						<>
							<p>Shakeel Ahmed</p>
							<p className="font-cinzel text-xl">Weds</p>
							<p className="flex flex-col items-center justify-center gap-5">Shaba Bano <span className="font-cinzel text-[16px] sm:text-2xl leading-[1.5]">D/O Mrs. & Mr. Mohammad Shahid (Jaipur)</span></p>
						</>
					</BottomToTopAnimate>
					<BottomToTopAnimate className="font-tangerine text-4xl text-[#6c87ad] mb-5 text-center">
						<p>Save the Date</p>
					</BottomToTopAnimate>
					<BottomToTopAnimate className="flex flex-col items-center justify-center gap-2 sm:gap-4 font-cinzel text-[15px] sm:text-xl text-[#3a546b] mb-10 text-center">
						<>
							<p>3rd Oct 2025, Friday Mail, 6 P.M</p>
							<p>3rd Oct 2025, Friday Baraat Departure for Jaipur, 9 P.M</p>
							<p>4th Oct 2025, Saturday Nikaah, 1 P.M</p>
							<p>4th Oct 2025, Saturday Baraat Departure to Guna, 3:30 P.M</p>
							<p>5th Oct 2025, Sunday Dawat-e-Walima 7 P.M</p>
						</>
					</BottomToTopAnimate>
					<BottomToTopAnimate className="font-tangerine text-4xl text-[#6c87ad] mb-5 text-center">
						<>Venue - Hotel Parkview Ashoka, Guna (M.P)</>
					</BottomToTopAnimate>
				</>
			)}
    </div>
	)
}