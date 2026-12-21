// https://docs.findkit.com/ui/setup
import {
	FindkitUI,
	css,
	html,
} from "https://cdn.findkit.com/ui/v1.7.2/esm/index.js";


const params = new URLSearchParams(window.location.search);

const publicToken = params.get("publicToken");
const name = params.get("name");
const container = document.querySelector(".container");

if (publicToken) {
	init();
} else {
	container.innerHTML = `
		<h1>Findkit Demo</h1>
		<p>
			Generate <a href="https://docs.findkit.com/ui/">Findkit
			UI</a> demo by entering the project public token below.
		</p>
		<p>
			<form>
				<label for="name">Project Name</label>
				<input type="text" name="name" id="name" />
				<label for="publicToken">Public token</label>
				<input type="text" name="publicToken" id="publicToken" />
				<button type="submit">Create</button>
		</p>
	`;
}

function init() {
	const ui = new FindkitUI({
		publicToken,
		container,

		minTerms: 0,

		// https://docs.findkit.com/ui/styling
		css: css`
			.findkit--container {
			  --findkit--brand-color: #c828d2;
			}

			.findkit--magnifying-glass-lightning {
			  visibility: visible;
			}

			.findkit--highlight {
			  color: #727272;
			}

			.logo {
			  display: flex;
			  align-self: center;
			  margin-top: 1rem;
			  margin-bottom: 1rem;
			  width: clamp(10vw, 335px, 70vw);
			}

			.findkit--header p {
			  text-align: center;
			}

			.description {
			  font-style: italic;
			  text-align: center;
			  width: clamp(10vw, 60ch, 80vw);
			  align-self: center;
			  margin-top: 1rem;
			  margin-bottom: 1rem;
			}

			.description a:hover,
			.description a:visited {
			  color: #0000ba;
			}
		`,

		// https://docs.findkit.com/ui/slot-overrides/
		slots: {
			// https://docs.findkit.com/ui/slot-overrides/slots#header
			Header(props) {
				return html`
					<img src="/findkit.svg" class="logo" />
					<p class="description">
						<a href="https://docs.findkit.com/ui/">Findkit UI</a> demo
						${name ? ` for ${name}` : ""}
					</p>
					${props.children}
				`;
			},
		},
	});

	ui.on("open", (e) => {
		e.container.shadowRoot.querySelector("input").focus();
	});
}
