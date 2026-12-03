/**
 * -h/--help (boolean): Hiển thị hướng dẫn sử dụng
 * -n/--line-numbers (boolean): Đánh số thứ tự từng dòng code
 * -c/--copy (boolean): Copy kết quả vào clipboard thay vì chỉ in ra màn hình
 * -o <file>/--output <file> (string/null): Ghi kết quả ra một file mới thay vì in ra
 */

export const parseArgs = (args) => {
	const targets = [];
	const options = {
		help: false,
		lineNumbers: false,
		copy: false,
		output: null,
	};

	for (let i = 0; i < args.length; i++) {
		switch (args[i]) {
			case "-h":
			case "--help":
				options.help = true;
				break;
			case "-n":
			case "--line-numbers":
				options.lineNumbers = true;
				break;
			case "-c":
			case "--copy":
				options.copy = true;
				break;
			case "-o":
			case "--output":
				if (args[i + 1] == undefined || args[i + 1].startsWith("-")) {
					throw new Error("Lỗi: Thiếu tên file!");
				}
				options.output = args[i + 1];
				i++;
				break;
			default:
				if (args[i].startsWith("-")) {
					throw new Error("Lỗi: Cờ không hợp lệ!");
				}

				targets.push(args[i]);
		}
	}

	if (!options.help && !targets.length) {
		throw new Error("Lỗi: Thiếu tên file!");
	}

	return {
		targets,
		options,
	};
};
