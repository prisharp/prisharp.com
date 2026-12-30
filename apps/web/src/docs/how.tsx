import { LINK } from "@/components/section";
import { Prism } from "@/technologies/prism/prism";
import { Code, DocLink, Part, Text } from "./layout";

// what Next.js leaves, which docs.test.ts checks against the catalog
export const TRACES = ["window.next", "/_next/static/", "__NEXT_DATA__"];

export function How() {
	return (
		<>
			<Prism
				small
				color="#ffffff"
				traces={TRACES}
				label="The traces Next.js leaves in a page, lit through a prism"
			/>
			<div>
				<Part title="The evidence">
					<Text>
						Each page you open gets its count on the icon. Click it to see the
						list. Open any result to see what gave it away, like{" "}
						<Code>window.next</Code> or <Code>/_next/static/</Code> here, the
						file it was found in and the text around it. When it's an element,
						Show on page outlines it on the page.
					</Text>
				</Part>
				<Part title="What comes with it">
					<Text>
						Next.js is built on React, so finding one brings in the other.
					</Text>
				</Part>
				<Part title="How the list is ordered">
					<Text>
						The list shows what was found two to a row, by category: frameworks
						and site builders first, then UI libraries and styling, then
						hosting, then services such as analytics.
					</Text>
				</Part>
				<Part title="Why some count double">
					<Text>
						A trace only one technology leaves is enough on its own. One that
						others could leave counts half and needs a second.
					</Text>
				</Part>
				<Part title="What it can't see">
					<Text>
						Code that runs on a site's servers never reaches your browser, so it
						can't be read.
					</Text>
				</Part>
				<Part title="Where it happens">
					<Text>
						In your browser, and nothing is sent anywhere. See the{" "}
						<DocLink page="/docs/technologies/" className={LINK}>
							technologies
						</DocLink>{" "}
						for every trace, or{" "}
						<a href="/privacy/" className={LINK}>
							privacy
						</a>{" "}
						for what is read.
					</Text>
				</Part>
			</div>
		</>
	);
}
