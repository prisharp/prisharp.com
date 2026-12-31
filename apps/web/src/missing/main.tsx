import { StrictMode } from "react";
import { Page } from "@/components/page";
import { mount } from "@/mount";
import "../styles.css";
import { asked } from "./find";
import { Missing } from "./missing";

export const page = mount(
	<StrictMode>
		<Page footer={false}>
			<Missing asked={asked(location.pathname)} />
		</Page>
	</StrictMode>,
);
