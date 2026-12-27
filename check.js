import { globSync, readFileSync } from "node:fs";

for (const name of ["astro", "vite"]) {
	const files = globSync(`dist/${name}/**/*.{js,mjs}`).filter((file) => {
		return readFileSync(file, "utf-8").includes("secret-value-from-build");
	});

	console.log(`${name}: ${files.length > 0 ? `secret found in ${files.join(", ")}` : "secret not found"}`);
}
