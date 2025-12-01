'use client';
import { useEffect, useState } from 'react';

function home() {
	let [count, setCount] = useState(0);
	let [data, setData] = useState('');
	let [resumeInfo, setResumeInfo] = useState(`
		Experience
Front-End Web Developer Intern September 2025 – November 2025
Thermolio AI Remote
• Developed custom, Figma-prototyped front-end components with tailored CSS styling and JavaScript
functionality to boost user retention and engagement.
• Created and implemented a refreshed UI/UX strategy with custom visual assets and improved user flows,
contributing to a 70%+ increase in daily site traffic post-launch.
Co-Founder December 2024 – Present
Project CAHTA Toronto, ON
• Co-founded a tech startup with a cross-functional team to revolutionize marine capture technology,
supporting the full product life cycle from ideation and prototyping to stakeholder pitching.
• Secured $10,000+ in funding and mentorship opportunities by participating in 5+ pitch competitions,
demonstrating strong verbal and written communication skills.
• Engaged in top-tier innovation programs such as Cooperathon and Ocean Startup Project’s Lab2Market
Oceans, with selection for TMU’s upcoming DMZ Basecamp.
• Directed a cross-functional team to address UN Sustainable Development Goals, aligning product strategy
with global impact targets.
Software Developer October 2024 – Present
Machinery, Logic, Power Toronto, ON
• Managed a team of three to develop and deliver 4+ interactive workshops on robotics and engineering
concepts such as robot circuitry and CAD software, enhancing student engagement and technical skills.
• Developed and deployed a responsive website using Next.js, TypeScript, and Tailwind CSS, enhancing the
company’s online presence with a fast, search engine optimized design.
• Collaborated with 5 team members to develop an embedded systems-based wearable computer peripheral
with C++, utilizing sensor fusion algorithms to convert raw sensor readings into precise, usable outputs.
Robotics/Coding Instructor May 2024 – Present
Zebra Robotics Brampton, ON
• Worked effectively with 4+ other coaches to organize in-depth STEM activities for 50+ students,
including developing specialized websites to engage students.
• Demonstrated effective one-on-one tutoring skills to teach the concepts of Python, HTML, CSS,
JavaScript, Arduino, LEGO SPIKE robotics, and various computer engineering concepts.
• Converted 3 prospective students into program participants, contributing $570 in monthly revenue.
• Assisted students at Chinguacousy Secondary School as a mentor for the 2025 FIRST Robotics
Competition, teaching Java programming and electrical systems, building future STEM leaders.
Projects
Raisearch | Next.js, Supabase, Gemini Developer API August 2025 – Present
• Built and shipped Raisearch, a web app that streamlines academic research by combining web data
collection, LLM-driven summarization, and a rich text editor into a single, easy-to-use workflow.
• Developed an AI-powered summarization feature that transforms complex web content into concise,
actionable insights, accelerating the research process.
• Designed and implemented a secure and scalable system using Next.js and Supabase (PostgreSQL),
integrating continuous integration and deployment (CI/CD) pipelines to streamline development, while
optimizing search engine visibility (SEO) to grow the user base and ensure data security.
TER3M0 Arduino Project | C++, Arduino, Computer engineering May 2023 – Present
• Created detailed robotics lessons on theoretical and practical computer engineering concepts, taught to
100+ secondary school students.
• Showed thorough understanding of the Arduino platform, expertly teaching and demonstrating C++
syntax and built-in functions and libraries, leading to a more involved learning experience.
Web Chat Server | Java, Jakarta EE, WebSockets, Apache Maven November 2023 – November 2023
• Served as project lead by coordinating development efforts, delegating tasks based on team strengths, and
facilitating smooth communication and alignment across a team of 4 developers.
• Designed and implemented the backend for a real-time web chat application using a WebSocket-based
protocol, enabling low-latency bidirectional messaging and an interactive user experience.
• Managed version control workflows through Git and GitHub, overseeing branch strategy and code reviews
to maintain code quality.
Data Analysis - Movie length | Python, Numpy, matplotlib December 2023 – January 2024
• Cleaned, aggregated, and analyzed a 1000-entry dataset using Pandas and NumPy, and used Seaborn and
Matplotlib to visualize data (regression and box plots) to identify statistical correlations and trends.
NurSchedule | Next.js, TypeScript August 2025 – August 2025
• Built in 48 hours at the TerraHacks Hackathon, NurSchedule is a scheduling platform that uses
natural-language processing to update schedules, streamlining the staff scheduling process.
• Developed RESTful API endpoints and integrated a Supabase PostgreSQL database to manage data.
• Integrated automated email notifications to inform staff of schedule updates and confirmations.
Python Mathematical Approximation Library | Python, Numerical Analysis May 2024 – Present
• Created functions to explore and compare methods of mathematical approximations for trigonometric
operations and root finding, demonstrating expertise with Python syntax and numerical methods.
Wearable Computer Mouse Peripheral | Embedded Systems, C/C++ March 2025 – October 2025
• Developed a velocity filter to convert raw 9-axis IMU readings into usable outputs, demonstrating
understanding of integrating mathematics into low-level C/C++ microcontroller programming.
• Utilized sensor fusion algorithms such as the Madgwick orientation filter to refine the device’s usability.
Technical Skills
Languages: Python, Bash, JavaScript, Java, SQL, C++, Rust, Haskell, Elixir, x86 Assembly, AVR Assembly
Frameworks/Libraries: React, Next.js, Express.js, FastAPI, NumPy, pandas, Matplotlib
Developer Tools: Git, Supabase (PostgreSQL), MongoDB, Maven, Vercel, Linux/UNIX, VSCode
Additional Skills: Agile Methodologies, Arduino/ESP32, Circuit Building, CAD Design`);
	let [coverLetterSections, setCoverLetterSections] = useState('');
	let [instructions, setInstructions] = useState('');
	let [jobDescription, setJobDescription] = useState('');

	let [resOutput, setResOutput] = useState('');
	let [covOutput, setCovOutput] = useState('');

	useEffect(() => {
		async function loadMessage() {
			const res = await fetch('http://localhost:8000');
			const data = await res.json();
			console.log(data);
			setData(data.message);
		}

		loadMessage();
	}, []);

	const sendGenerateSections = async () => {
		setResOutput('');
		setCovOutput('');
		const res = await fetch('http://localhost:8000/process', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				resume_info: resumeInfo,
				cover_letter_sections: coverLetterSections,
				instructions: instructions,
				job_description: jobDescription,
			}),
		});
		const data = await res.json();
		setResOutput(data.generated_resume);
		setCovOutput(data.generated_cover_letter);
	};

	return (
		<div>
			<h1 className="text-3xl">Ishaan's resume thing</h1>

			<div className="w-full flex flex-row justify-center align-middle">
				<textarea
					name="resume_info"
					id="res-info"
					className="border-2 m-2 flex-1"
					placeholder="resume sections here"
					value={resumeInfo}
					onChange={(e) => setResumeInfo(e.target.value)}
				></textarea>
				<textarea
					name="cover_letter_sections"
					id="cov-info"
					className="border-2 m-2 flex-1"
					placeholder="cover letter sections here"
					value={coverLetterSections}
					onChange={(e) => setCoverLetterSections(e.target.value)}
				></textarea>
			</div>

			<div className="w-full flex flex-row justify-center align-middle">
				<textarea
					name="instructions"
					id="instructions"
					className="border-2 m-2 flex-1"
					placeholder="instructions here"
					value={instructions}
					onChange={(e) => setInstructions(e.target.value)}
				></textarea>
			</div>

			<div className="w-full flex flex-row justify-center align-middle">
				<textarea
					name="job_description"
					id="job-description"
					className="border-2 m-2 flex-1"
					placeholder="job description here"
					value={jobDescription}
					onChange={(e) => setJobDescription(e.target.value)}
				></textarea>
			</div>

			<div className="w-full flex flex-row justify-center align-middle">
				<button
					onClick={sendGenerateSections}
					className="py-2 px-4 rounded-md border"
				>
					Send POST
				</button>
			</div>

			<div className="w-full flex flex-row justify-center align-middle">
				<div
					className="border-gray-500 border rounded-3xl p-5 m-3 min-h-30 min-w-30"
					id="res-output"
				>
					{resOutput}
				</div>
				<div
					className="border-gray-500 border rounded-3xl p-5 m-3 min-h-30 min-w-30"
					id="cov-output"
				>
					{covOutput}
				</div>
			</div>

			<div>{count}</div>
			<button
				onClick={() => {
					setCount((count += 1));
				}}
			>
				Click me!!
			</button>
			<div>{data}</div>
		</div>
	);
}

export default home;
