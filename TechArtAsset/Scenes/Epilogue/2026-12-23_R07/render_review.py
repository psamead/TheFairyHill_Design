"""Render the R07 review using the recorded N15 and N18 playthroughs."""
from pathlib import Path
import subprocess
import tempfile

revision = Path(__file__).resolve().parent
shared = revision.parents[3]
shots = shared / "ForDesignScreenShot"
memory = shots / "2026-12-22_for-s3-section2-n15/References/S3_Section2_N15/Corridor_N15.mp4"
epilogue = shots / "2026-12-22_for-epilogue-n18/References/Epilogue_N18/Natural.mp4"
art = revision.parent / "2026-12-22_R06/art"
green = "0x91926b"
base = "fps=30,scale=1280:720,setsar=1,format=yuv420p"

def run(args):
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *map(str,args)], cwd=revision, check=True)

with tempfile.TemporaryDirectory() as temp:
    temp = Path(temp)
    clips = []
    def clip(inputs, vf, seconds, complex_filter=False):
        path = temp / f"{len(clips)}.mp4"
        filters = ["-filter_complex", vf, "-map", "[v]"] if complex_filter else ["-vf", vf]
        run([*inputs, *filters, "-an", "-t", seconds, "-c:v", "libx264", "-threads", 4, "-preset", "veryfast", "-crf", 17, "-pix_fmt", "yuv420p", path])
        clips.append(path)
    def recorded(file, start, seconds, effect):
        clip(["-ss", start, "-i", file], base + "," + effect, seconds)

    recorded(memory, 41, 3, "fade=t=out:st=2.4:d=0.6:color=white")
    recorded(memory, 45.1, 2, "fade=t=in:d=0.7:color=white,fade=t=out:st=1.7:d=0.3")
    recorded(epilogue, 0, 4, f"fade=t=in:d=0.25,fade=t=out:st=3.5:d=0.5:color={green}")
    recorded(epilogue, 4.7, 35, f"fade=t=in:d=0.65:color={green},fade=t=out:st=34.1:d=0.9")
    clip(["-f","lavfi","-i","color=black:s=1280x720:r=30"], "drawtext=fontfile=../2026-12-22_R06/art/Fondamento-Regular.ttf:text='To be continued…':fontsize=49:fontcolor=0xefe1ba:x=(w-tw)/2:y=(h-th)/2,fade=t=in:st=0.2:d=0.5,fade=t=out:st=2.15:d=0.45", 2.7)
    clip(["-loop",1,"-framerate",30,"-i", art/"Forest_Entrance_MJ_r02_U2_upscale_candidate_v1.png","-loop",1,"-framerate",30,"-i",art/"back.png"], "[0:v]scale=1280:720,setsar=1[forest];[1:v]scale=-1:240[girl];[forest][girl]overlay=x=325:y=430,format=yuv420p,fade=t=in:d=0.65,fade=t=out:st=2.95:d=0.65[v]", 3.6, True)
    recorded(epilogue, 40.1, 0.9, "fade=t=in:d=0.4")
    manifest = temp/"clips.txt"
    manifest.write_text("\n".join("file '" + p.as_posix() + "'" for p in clips), encoding="utf-8")
    # Keep each music cue at its original offset within the corresponding shot.
    audio = "[1:a]atrim=start=41:end=44,asetpts=PTS-STARTPTS,afade=t=out:st=2.94:d=0.06[a];[1:a]atrim=start=45.1:end=47.1,asetpts=PTS-STARTPTS,afade=t=in:d=0.06,afade=t=out:st=1.7:d=0.3[b];[2:a]atrim=end=4,asetpts=PTS-STARTPTS,afade=t=out:st=3.94:d=0.06[c];[2:a]atrim=start=4.7:end=39.7,asetpts=PTS-STARTPTS,afade=t=in:d=0.08,afade=t=out:st=34:d=1[d];[a][b][c][d]concat=n=4:v=0:a=1,apad[sound]"
    run(["-f","concat","-safe",0,"-i",manifest,"-i",memory,"-i",epilogue,"-filter_complex",audio,"-map","0:v","-map","[sound]","-shortest","-c:v","copy","-c:a","aac","-b:a","192k","-movflags","+faststart", revision/"Epilogue_R07_review.mp4"])
