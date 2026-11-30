import { mount } from "svelte";
import LocalApp from "./LocalApp.svelte";
import "./global.css";

const app = mount(LocalApp, {
	target: document.body,
});

export default app;
