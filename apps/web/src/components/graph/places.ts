/** The place on the list a graph's point is around: the 500th, 750th and on. */
export const placeOf = (at: number) => 500 + at * 250;

const number = (value: number) => value.toLocaleString("en");
/** The first and last place a point counts: "1 to 1,000". */
export const around = (at: number) =>
	`${number(placeOf(at) - 499)} to ${number(placeOf(at) + 500)}`;
