"""Extract ALL frames from ANI cursor files and build sprite sheets for web animation."""
import struct
from pathlib import Path


def parse_ani_frames(ani_path: Path) -> list[bytes]:
	"""Parse a RIFF/ACON .ani file and return raw ICO blobs for each frame."""
	data = ani_path.read_bytes()
	if data[:4] != b"RIFF" or data[8:12] != b"ACON":
		raise ValueError(f"Not an ANI file: {ani_path}")

	frames: list[bytes] = []
	offset = 12
	total = len(data)
	while offset < total - 8:
		chunk_id = data[offset:offset + 4]
		chunk_size = struct.unpack_from("<I", data, offset + 4)[0]
		body_start = offset + 8
		if chunk_id == b"LIST":
			list_type = data[body_start:body_start + 4]
			if list_type == b"fram":
				inner = body_start + 4
				inner_end = body_start + chunk_size
				while inner < inner_end - 8:
					sub_id = data[inner:inner + 4]
					sub_size = struct.unpack_from("<I", data, inner + 4)[0]
					if sub_id == b"icon":
						frames.append(data[inner + 8:inner + 8 + sub_size])
					inner += 8 + sub_size + (sub_size & 1)
		offset = body_start + chunk_size + (chunk_size & 1)
	return frames


def get_ani_hotspot(ani_path: Path) -> tuple[int, int]:
	"""Extract the hotspot (x, y) from the first frame's ICO entry in an ANI file."""
	data = ani_path.read_bytes()
	offset = 12
	total = len(data)
	while offset < total - 8:
		chunk_id = data[offset:offset + 4]
		chunk_size = struct.unpack_from("<I", data, offset + 4)[0]
		body_start = offset + 8
		if chunk_id == b"LIST":
			list_type = data[body_start:body_start + 4]
			if list_type == b"fram":
				inner = body_start + 4
				inner_end = body_start + chunk_size
				while inner < inner_end - 8:
					sub_id = data[inner:inner + 4]
					sub_size = struct.unpack_from("<I", data, inner + 4)[0]
					if sub_id == b"icon":
						ico_data = data[inner + 8:inner + 8 + sub_size]
						ico_type = struct.unpack_from("<H", ico_data, 2)[0]
						if ico_type == 2:
							hx = struct.unpack_from("<H", ico_data, 6 + 4)[0]
							hy = struct.unpack_from("<H", ico_data, 6 + 6)[0]
							return (hx, hy)
						return (0, 0)
					inner += 8 + sub_size + (sub_size & 1)
		offset = body_start + chunk_size + (chunk_size & 1)
	return (0, 0)


def ico_blob_to_image(ico_blob: bytes):
	"""Convert a raw ICO blob to a Pillow RGBA Image."""
	import tempfile
	from PIL import Image

	with tempfile.NamedTemporaryFile(suffix=".ico", delete=False) as tmp:
		tmp.write(ico_blob)
		tmp_path = tmp.name
	try:
		with Image.open(tmp_path) as img:
			img.seek(0)
			return img.convert("RGBA")
	finally:
		Path(tmp_path).unlink(missing_ok=True)


def build_sprite_sheet(frames: list, out_path: Path) -> tuple[int, int]:
	"""Combine frames into a horizontal sprite sheet. Returns (frame_w, frame_h)."""
	from PIL import Image

	frame_w, frame_h = frames[0].size
	total_w = frame_w * len(frames)
	sheet = Image.new("RGBA", (total_w, frame_h), (0, 0, 0, 0))
	for i, frame in enumerate(frames):
		sheet.paste(frame, (i * frame_w, 0), frame)
	sheet.save(out_path, "PNG")
	return frame_w, frame_h


def main() -> None:
	src_dir = Path(r"D:\鼠标指针\东雪莲2\azuma2\azuma2")
	out_dir = Path(r"C:\Users\JOKERW\Desktop\web\FireflyPriWeb\public\assets\images\cursor")
	out_dir.mkdir(parents=True, exist_ok=True)

	# Key cursor states for a website
	key_cursors = ["pointer", "link", "text", "cross", "move", "unavailable", "help", "busy"]

	print("Extracting ANI frames + building sprite sheets:\n")
	result = {}
	for name in key_cursors:
		ani_file = src_dir / f"{name}.ani"
		if not ani_file.exists():
			print(f"  SKIP {name} (not found)")
			continue

		raw_frames = parse_ani_frames(ani_file)
		if not raw_frames:
			print(f"  SKIP {name} (no frames)")
			continue

		frames = [ico_blob_to_image(b) for b in raw_frames]
		frame_w, frame_h = frames[0].size

		# Build sprite sheet
		sheet_path = out_dir / f"{name}-sheet.png"
		build_sprite_sheet(frames, sheet_path)

		# Also save first frame as individual PNG (for static fallback)
		frames[0].save(out_dir / f"{name}.png", "PNG")

		hx, hy = get_ani_hotspot(ani_file)
		n = len(frames)
		sheet_size = sheet_path.stat().st_size
		print(f"  {name}: {n} frames, {frame_w}x{frame_h} each, sheet={sheet_size}B, hotspot=({hx},{hy})")
		result[name] = {"frames": n, "w": frame_w, "h": frame_h, "hotspot": [hx, hy]}

	# Output a JSON manifest for the JS/CSS to use
	import json
	manifest_path = out_dir / "cursor-manifest.json"
	manifest_path.write_text(json.dumps(result, indent=2), encoding="utf-8")
	print(f"\nManifest saved: {manifest_path}")
	print(f"Output dir: {out_dir}")


if __name__ == "__main__":
	main()
