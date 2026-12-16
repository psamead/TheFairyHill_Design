$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
node ./pulse.cjs
if ($LASTEXITCODE) {throw 'pulse render'}
# The first 0.4 seconds of the insert are a held still under the dissolve.
$graph='[0:v]fps=30,split=2[x][y];[x]trim=start=1:end=5,setpts=PTS-STARTPTS,format=yuv444p[a];[1:v]fps=30,tpad=start_mode=clone:start_duration=0.4,setpts=PTS-STARTPTS,format=yuv444p[b];[y]trim=start=8.5:end=12.5,setpts=PTS-STARTPTS,format=yuv444p[c];[a][b]xfade=transition=fade:duration=0.4:offset=3.6[ab];[ab][c]xfade=transition=fade:duration=0.4:offset=6.3,fade=t=out:st=9.9:d=0.4,format=yuv420p[out];[2:a]atrim=duration=10.3,volume=0.29,afade=t=in:d=0.65,afade=t=out:st=9.35:d=0.95[music]'
ffmpeg -v error -y -filter_complex_threads 3 -i '../preview_r02/S3_Corridor_clean_r02.mp4' -i 'S3_01b_pulse_v1.mp4' -i '../../../../TechArtAsset/Audio/Chapter_II/S3_TombCorridor_BGM_v1_loop.wav' -filter_complex $graph -map '[out]' -map '[music]' -c:v libx264 -threads 5 -crf 15 -preset fast -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart -c:a aac -b:a 192k -ar 48000 -t 10.3 'S3_door_pulse_fire_v1.mp4'
if ($LASTEXITCODE) {throw 'context render'}
