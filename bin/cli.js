#!/usr/bin/env node
import { parseArgs } from "../src/parser.js";
import { collectFiles } from "../src/walker.js";
import { formatOutput } from "../src/formatter.js";
import { spawnSync } from "node:child_process";
import fs from "node:fs";

try {
	const { targets, options } = parseArgs(process.argv.slice(2));

	if (options.help) {
		console.log(
			"-h/--help: Hiển thị hướng dẫn sử dụng\n" +
				"-n/--line-numbers: Đánh số thứ tự từng dòng code\n" +
				"-c/--copy: Copy kết quả vào clipboard thay vì chỉ in ra màn hình\n" +
				"-o <file>/--output <file>: Ghi kết quả ra một file mới thay vì in ra",
		);
		process.exit(0);
	}
	const files = collectFiles(targets, options.output);
	const output = formatOutput(files, options.lineNumbers);
	if (!options.output) {
		console.log(output);
	}

	if (options.copy) {
		const result = spawnSync("clip", [], { input: output });
		if (result.status !== 0) {
			throw new Error("Lỗi: Không thể copy vào clipboard!");
		}

		console.log("Đã copy vào clipboard!");
	}

	if (options.output) {
		fs.writeFileSync(options.output, output, "utf-8");
		console.log(`Đã ghi vào file ${options.output}`);
	}
} catch (error) {
	console.log(error.message);
	process.exit(1);
}
