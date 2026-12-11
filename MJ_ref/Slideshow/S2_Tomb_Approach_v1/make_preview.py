"""Render the design preview with the project's existing art and music."""

from argparse import ArgumentParser
from pathlib import Path
from subprocess import PIPE, Popen

from PIL import Image, ImageDraw, ImageFont, ImageOps


FOLDER = Path(__file__).resolve().parent
ROOT = FOLDER.parents[2]
SIZE = (1920, 1080)
FPS = 30
INK = (239, 227, 194)
FONT = ROOT / "TechnicalArt/fonts/Fondamento-Regular.ttf"
SOURCE = ROOT / "TechArtAsset/Scenes/S2_TombEntrance/2026-12-04_chapter2_opening"


def artwork(path, crop=None):
    with Image.open(path) as source:
        if crop is not None:
            source = source.crop(crop)
        return ImageOps.fit(source.convert("RGB"), SIZE, method=Image.Resampling.LANCZOS)


def forest_edge():
    image = artwork(
        FOLDER.parent / "Forest_Entry_v1/Forest_Entry_01_MJ_r01_U1_upscale_candidate_v1.png",
        (284, 176, 2628, 1494),
    )
    actor_path = ROOT / (
        "TechArtAsset/Characters/Niamh/Motion_v8/appearance_front_ornament_v2/"
        "Niamh_side_static_v3_ornament_fix_v2.png"
    )
    with Image.open(actor_path) as actor:
        figure = actor.convert("RGBA")
    figure.thumbnail((180, 215), Image.Resampling.LANCZOS)
    image.paste(figure, (415, 906 - figure.height), figure)
    return image


def caption_art(image, caption, *, position=(108, 961), anchor="ls", font_size=36):
    underlay = Image.new("RGBA", SIZE)
    draw = ImageDraw.Draw(underlay)
    for y in range(790, SIZE[1]):
        opacity = int(152 * (y - 790) / (SIZE[1] - 790))
        draw.line((0, y, SIZE[0], y), fill=(5, 10, 15, opacity))
    layout = Image.alpha_composite(image.convert("RGBA"), underlay)
    draw = ImageDraw.Draw(layout)
    draw.text(
        position, caption, fill=INK, font=ImageFont.truetype(str(FONT), font_size),
        anchor=anchor, stroke_width=2, stroke_fill=(17, 22, 24),
    )
    draw.text(
        (1865, 1035), "ANY KEY — NEXT · ESC — SKIP", fill=(*INK, 223),
        font=ImageFont.truetype(str(FONT), 20), anchor="rs",
        stroke_width=1, stroke_fill=(17, 22, 24),
    )
    return layout.convert("RGB")


def preview_frames(first, first_caption, second, second_caption, chapter, entry):
    black = Image.new("RGB", SIZE)
    for frame in range(1, 13):
        yield Image.blend(black, first_caption, frame / 12)
    for _ in range(96):
        yield first_caption
    for frame in range(1, 13):
        progress = frame / 12
        outgoing = Image.blend(first_caption, first, min(progress * 2, 1))
        incoming = Image.blend(second, second_caption, max(progress * 2 - 1, 0))
        yield Image.blend(outgoing, incoming, progress)
    for _ in range(114):
        yield second_caption
    for frame in range(1, 13):
        yield Image.blend(second_caption, black, frame / 12)
    for frame in range(1, 21):
        yield Image.blend(black, chapter, frame / 20)
    for _ in range(52):
        yield chapter
    for frame in range(1, 27):
        yield Image.blend(chapter, entry, frame / 26)
    for _ in range(36):
        yield entry


def main():
    parser = ArgumentParser()
    parser.add_argument("--version", choices=("1", "2", "3", "4", "5", "6", "7", "8"), default="8")
    version = parser.parse_args().version
    output = FOLDER / f"S2_Tomb_Approach_preview_v{version}.mp4"
    if version != "1":
        first_art = "S2_Tomb_Approach_01_Niamh_composite_v1.png"
        if version == "7":
            first_art = "S2_Tomb_Approach_01_Niamh_U2_run_composite_v2.png"
        elif version == "8":
            first_art = "S2_Tomb_Approach_01_Niamh_U2_run_owner_retouch_v3.png"
        first = artwork(FOLDER / first_art)
        second_art = {
            "4": "S2_Tomb_Approach_02_triple_spiral_v1.png",
            "5": "S2_Tomb_Approach_02_v6_stone_v2.png",
            "6": "S2_Tomb_Approach_02_v6_stone_owner_retouch_v3.png",
            "7": "S2_Tomb_Approach_02_v6_stone_owner_retouch_v3.png",
            "8": "S2_Tomb_Approach_02_v6_stone_owner_retouch_v3.png",
        }.get(version, "S2_Tomb_Approach_02_tomb_framed_v1.png")
        second = artwork(FOLDER / second_art)
    else:
        first = forest_edge()
        second = artwork(SOURCE / "S2_TombEntrance_v13_before_reveal.png", (602, 0, 3105, 1408))
    chapter = artwork(SOURCE / "Chapter_II_placeholder_r01.png")
    entry = artwork(
        ROOT / "ForDesignScreenShot/2026-12-08_for-s2-r03-playtest/References/"
        "S2_Playtest_R03/02_S2_Left.png"
    )
    first_line = "Niamh followed the path out of the woods."
    if version not in ("1", "2"):
        first_caption = caption_art(first, first_line, position=(943, 485), anchor="mm", font_size=30)
    else:
        first_caption = caption_art(first, first_line)
    second_line = "A cold light shone beneath the hill."
    if version in ("5", "6", "7", "8"):
        second_caption = caption_art(second, second_line, position=(704, 968), anchor="mm")
    elif version == "4":
        second_caption = caption_art(second, second_line, position=(435, 202), anchor="mm")
    else:
        second_caption = caption_art(second, second_line)
    forest_music = ROOT / "TechArtAsset/Audio/S1b_FOREST_BGM_v1_loop.ogg"
    exterior_music = ROOT / "TechArtAsset/Audio/Chapter_II/S2_TombEntrance_BGM_v1_loop.ogg"
    audio = (
        "[1:a]atrim=start=15:duration=7.8,asetpts=PTS-STARTPTS,"
        "afade=t=in:d=0.25,afade=t=out:st=5.8:d=2,volume=0.50[forest];"
        "[2:a]atrim=duration=2.067,asetpts=PTS-STARTPTS,afade=t=in:d=0.85,"
        "volume=0.30,adelay=10600:all=1[exterior];"
        "[forest][exterior]amix=inputs=2:duration=longest:normalize=0[mix]"
    )
    command = [
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{SIZE[0]}x{SIZE[1]}",
        "-framerate", str(FPS), "-i", "pipe:0",
        "-i", str(forest_music), "-i", str(exterior_music),
        "-filter_complex", audio, "-map", "0:v", "-map", "[mix]",
        "-c:v", "libx264", "-preset", "fast", "-crf", "19", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", str(output),
    ]
    frames = preview_frames(first, first_caption, second, second_caption, chapter, entry)
    with Popen(command, stdin=PIPE) as encoder:
        assert encoder.stdin is not None
        previous = None
        for image in frames:
            if image is not previous:
                pixels = image.tobytes()
                previous = image
            encoder.stdin.write(pixels)
        encoder.stdin.close()
        if encoder.wait() != 0:
            raise RuntimeError("FFmpeg could not render the S2 preview.")


if __name__ == "__main__":
    main()
