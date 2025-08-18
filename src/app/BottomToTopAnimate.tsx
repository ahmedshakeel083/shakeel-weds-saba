import { motion, useAnimation, useInView } from "framer-motion"
import { ReactElement, useEffect, useRef } from "react";

const BottomToTopAnimate = ({ children, className }: {children: ReactElement, className: string}) => {
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true });
	const mainControls = useAnimation();

	useEffect(() => {
		if(isInView) mainControls.start("visible");
	}, [isInView])

	return (
		<motion.div
				ref={ref}
				variants={{
					hidden: { opacity: 0, y:20 },
					visible: { opacity: 1, y:0 }
				}}
				initial="hidden"
				animate={mainControls}
				transition={{ duration: 0.5, delay: 0.25 }}
				className={className}
			>
				{children}
			</motion.div>
	)
}

export default BottomToTopAnimate;