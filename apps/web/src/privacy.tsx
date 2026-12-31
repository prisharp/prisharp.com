import { StrictMode } from "react";
import { Inner } from "@/components/page";
import { LINK, TEXT, TITLE } from "@/components/section";
import { Part, Text } from "@/components/text";
import { REPO } from "@/links";
import { mount } from "@/mount";
import "./styles.css";

const UPDATED = "December 28, 2026";

function Privacy() {
	return (
		<Inner>
			<header className="mb:8 @md:mb:12">
				<h1 data-title="page" className={`${TITLE} max-w:180`}>
					What Prisharp finds stays in your browser
				</h1>
				<p className={`${TEXT} max-w:150 mt:3 @md:mt:4 @md:fs:lg`}>
					Prisharp is a browser extension that shows which frameworks, libraries
					and hosts a page uses. It has no account, no analytics and no server
					of its own.
				</p>
				<p className={`${TEXT} mt:3 fs:sm`}>Privacy, last updated {UPDATED}</p>
			</header>
			<Part title="When it runs">
				<Text>
					On each web page you open, as it loads, to count the technologies it
					uses for the toolbar icon. When you click the icon, it reads the tab
					you are looking at again, for the full list. It does not run on the
					browser's own pages or on blank tabs.
				</Text>
			</Part>

			<Part title="The count on its icon">
				<Text>
					Prisharp's toolbar icon shows how many technologies each page uses, or
					a red cross on a page no extension may read. For this, Prisharp asks
					your browser, when you install it, to let it read every site you open.
					It reads each page the same way it does when you click, and puts the
					number on the icon. Each tab's number is kept in your browser's memory
					until the browser closes, so the icon can be drawn again when the
					browser turns light or dark. It is never sent anywhere.
				</Text>
			</Part>

			<Part title="What it reads">
				<Text>
					On each page you open, it reads the page's scripts, stylesheets, meta
					tags and the global variables frameworks leave behind. To read
					response headers and file contents, it requests the page and its
					scripts and stylesheets again, from the same servers the page already
					loads them from, usually straight from your browser's cache.
				</Text>
				<Text>
					When you click, it also runs its site checks, for what a site has that
					isn't a technology, such as link previews, a feed or a web app
					manifest. For that it asks the site for its robots.txt and
					sitemap.xml, one request each, to the site's own address. The count on
					the icon never does this, and turning off "Show site checks" in
					Settings stops it.
				</Text>
			</Part>

			<Part title="The popup inside the page">
				<Text>
					In Chrome, a click on the icon opens the popup inside the page you are
					on. The site can tell that something is open there, but it can't read
					what the popup shows.
				</Text>
			</Part>

			<Part title="Showing evidence on the page">
				<Text>
					When you click Show on page beside a piece of evidence, Prisharp
					outlines those elements on the tab you are looking at. It uses the
					same access it has when you click its icon, and asks for no more. The
					outline is drawn in your browser and goes away on its own, when you
					press Escape or when you click the page.
				</Text>
			</Part>
			<Part title="What leaves your browser">
				<Text>
					Nothing. The logos in the popup ship inside the extension, so it asks
					no other server for them. What it found on a tab is kept in the
					browser's memory, with that page's address, until that tab loads
					another page or closes, or the browser closes.
				</Text>
				<Text>
					The popup's links open only when you click them. A technology's link
					opens its page on prisharp.com, or its official website if it has none
					there. That is an ordinary visit to that website, and the address says
					nothing about the page you were looking at.
				</Text>
			</Part>

			<Part title="What it does not do">
				<Text>
					It does not look for personal information, form data or passwords, and
					it keeps no history of the pages you visit. It does not sell or share
					data: nothing it reads leaves your browser.
				</Text>
			</Part>

			<Part title="This website">
				<Text>
					prisharp.com has no analytics or tracking cookies. It is hosted on
					Vercel, which keeps standard server logs.
				</Text>
			</Part>

			<Part title="Questions">
				<Text>
					Prisharp is open source, so you can read exactly what it does. Ask
					anything on{" "}
					<a href={`${REPO}/issues`} className={LINK}>
						GitHub
					</a>
					.
				</Text>
			</Part>
		</Inner>
	);
}

export const page = mount(
	<StrictMode>
		<Privacy />
	</StrictMode>,
);
