import { Fragment } from "react";
import { catalog } from "virtual:catalog/docs";
import { LINK } from "@/components/section";
import { CATEGORIES } from "./category";
import { Part, Text } from "./layout";

/**
 * Every technology by name, under its category: what the technologies page
 * says before its JavaScript runs, and to a reader that never runs it.
 */
export function Names() {
	return (
		<div>
			{CATEGORIES.map(([category]) => (
				<Part key={category} title={category}>
					<Text>
						{catalog
							.filter((tech) => tech.category === category)
							.sort((a, b) =>
								a.name.localeCompare(b.name, "en", { sensitivity: "base" }),
							)
							.map((tech, index) => (
								<Fragment key={tech.id}>
									{index > 0 && ", "}
									{tech.page ? (
										<a href={tech.page} className={LINK}>
											{tech.name}
										</a>
									) : (
										tech.name
									)}
								</Fragment>
							))}
					</Text>
				</Part>
			))}
		</div>
	);
}
