import { StrictMode, useState } from "react";
import { Inner } from "@/components/page";
import { Opening } from "@/components/section";
import { Part, Text } from "@/components/text";
import { LOGOS, MEDIA } from "@/media-kit";
import { mount } from "@/mount";
import "./styles.css";

const address = (file: string) => `${location.origin}/media/${file}`;

const DATE = new Intl.DateTimeFormat("en", {
	month: "long",
	day: "numeric",
	year: "numeric",
	timeZone: "UTC",
});

/** Copies a file's link, and says so for a moment. */
function CopyLink({ file }: { file: string }) {
	const [done, setDone] = useState(false);
	return (
		<button
			type="button"
			data-button="small quiet"
			onClick={() => {
				void navigator.clipboard.writeText(address(file)).then(() => {
					setDone(true);
					setTimeout(() => setDone(false), 1500);
				});
			}}
		>
			{done ? "Copied" : "Copy link"}
		</button>
	);
}

const NAME =
	"as:fs fw:500 c:label td:none h:td:u br:sm fv:os:s fv:ow:1 fv:oo:2 fv:oc:focus/80";

const ROW =
	"d:f fd:c g:3 py:4 btw:1 btc:line fc:btw:0 fc:pt:0 @md:fd:r @md:ai:c @md:jc:sb @md:g:8";

const LIST = "w:100% m:0 p:0 sst:none";

/** A file's name, which opens it, and what it is under it. */
function Name({
	href,
	title,
	meta,
}: {
	href: string;
	title: string;
	meta: string;
}) {
	return (
		<div className="d:f fd:c g:1 min-w:0">
			<a href={href} target="_blank" rel="noreferrer" className={NAME}>
				{title}
			</a>
			<span className="fs:sm c:hint">{meta}</span>
		</div>
	);
}

/** The two buttons for one file, with what it's for in front when it has a twin. */
function Actions({ file, label }: { file: string; label?: string }) {
	return (
		<div className="d:f ai:c g:2">
			{label && <span className="w:12 fs:sm c:hint">{label}</span>}
			<CopyLink file={file} />
			{/* saves the file, rather than opening it */}
			<a href={`/media/${file}`} download data-button="small quiet">
				Download
			</a>
		</div>
	);
}

function MediaPage() {
	return (
		<Inner>
			<Opening title="Media">
				Images, videos and logos for sharing Prisharp, free to use in a post, an
				article or a talk. Every screenshot is the real extension.
			</Opening>
			<Part title="Images and videos">
				<Text>
					Newest first. Click a name to open the file. Its link stays the same,
					so it can be attached from a scheduler.
				</Text>
				<ul className={LIST}>
					{MEDIA.map((item) => (
						<li key={item.file} className={ROW}>
							<Name
								href={`/media/${item.file}`}
								title={item.title}
								meta={`${item.kind === "video" ? "Video" : "Image"} · ${DATE.format(new Date(item.added))}`}
							/>
							<Actions file={item.file} />
						</li>
					))}
				</ul>
			</Part>

			<Part title="Logos">
				<Text>
					The full logo and the mark, each for light and for dark backgrounds.
					Please keep their colors and proportions.
				</Text>
				<ul className={LIST}>
					{LOGOS.map((logo) => (
						<li key={logo.title} className={ROW}>
							<Name
								href={`/media/${logo.light}`}
								title={logo.title}
								meta={logo.format}
							/>
							<div className="d:f fd:c g:2 @lg:fd:r @lg:g:6">
								<Actions file={logo.light} label="Light" />
								<Actions file={logo.dark} label="Dark" />
							</div>
						</li>
					))}
				</ul>
			</Part>
		</Inner>
	);
}

export const page = mount(
	<StrictMode>
		<MediaPage />
	</StrictMode>,
);
