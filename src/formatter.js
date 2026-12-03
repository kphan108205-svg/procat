import path from "node:path";
import fs from "node:fs";

export const formatOutput = (files, isLineNumbers = false) => {
	const blocks = [];

	for (const file of files) {
		const pathRelative = path
			.relative(process.cwd(), file)
			.replaceAll("\\", "/");

		const content = fs.readFileSync(file, "utf-8");
		if (isLineNumbers) {
			const lines = content.split(/\r?\n/);
			const padWidth = String(lines.length).length;
			blocks.push(
				`============================ ${pathRelative} ============================\n` +
					lines
						.map((line, idx) => {
							return `${String(idx + 1).padStart(padWidth, " ")} | ${line}`;
						})
						.join("\n") +
					"\n",
			);
		} else {
			blocks.push(
				`============================ ${pathRelative} ============================\n` +
					content +
					"\n",
			);
		}
	}

	return blocks.join("\n");
};
