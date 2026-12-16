param([switch]$ReuseVideo)
$ErrorActionPreference='Stop'
$out=$PSScriptRoot
$tmp=Join-Path $env:TEMP 's3_corridor_02_u4'
$root=Resolve-Path (Join-Path $out '../../../..')
Push-Location $root
try {
if (!$ReuseVideo) {
 node "$out/render.cjs"
 if ($LASTEXITCODE) {throw 'render failed'}
}
ffmpeg -v error -y -filter_complex_threads 2 -i "$tmp/clean.mp4" -i 'TechArtAsset/Audio/Chapter_II/S3_TombCorridor_BGM_v1_loop.wav' -i 'TechArtAsset/Audio/SFX/Niamh_Motion_v1/SFX_Niamh_Step_stone_01_v1.wav' -f lavfi -i 'anoisesrc=color=brown:amplitude=0.85:duration=1.6:sample_rate=48000:seed=871' -f lavfi -i 'sine=frequency=490:duration=1.7:sample_rate=48000' -filter_complex '[1:a]atrim=duration=15,volume=0.29,afade=t=in:d=0.85,afade=t=out:st=13.2:d=1.8[m];[2:a]volume=0.8,adelay=7910:all=1[step];[3:a]lowpass=f=320,afade=t=in:d=0.09,afade=t=out:st=0.12:d=1.3,volume=0.75,adelay=825:all=1[thud];[4:a]afade=t=in:d=0.23,afade=t=out:st=0.24:d=1.4,volume=0.48,aecho=0.8:0.7:150|300:0.4|0.2,adelay=5920:all=1[bell];[m][step][thud][bell]amix=inputs=4:duration=first:normalize=0,alimiter=limit=0.93[mix]' -map 0:v -map '[mix]' -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart -t 15 "$out/S3_Corridor_clean_r02.mp4"
if ($LASTEXITCODE) {throw 'mix failed'}
ffmpeg -v error -y -filter_complex_threads 2 -i "$out/S3_Corridor_clean_r02.mp4" -loop 1 -framerate 24 -i "$tmp/cap0.png" -loop 1 -framerate 24 -i "$tmp/cap1.png" -filter_complex '[1:v]format=rgba,fade=t=in:st=1.25:d=0.32:alpha=1,fade=t=out:st=5.01:d=0.21:alpha=1[a];[2:v]format=rgba,fade=t=in:st=8.32:d=0.31:alpha=1,fade=t=out:st=12.44:d=0.23:alpha=1[b];[0:v][a]overlay=shortest=1[tmpv];[tmpv][b]overlay=shortest=1[v]' -map '[v]' -map 0:a -c:v libx264 -threads 3 -preset veryfast -crf 15 -pix_fmt yuv420p -profile:v baseline -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart -t 15 "$out/S3_Corridor_preview_r02.mp4"
if ($LASTEXITCODE) {throw 'subtitles failed'}
Copy-Item -LiteralPath "$tmp/cap0.png","$tmp/cap1.png" -Destination $out
New-Item -ItemType Directory -Force -Path "$out/qa" | Out-Null
foreach($t in @(2.5,10.5)){
  foreach($w in @(1280,1920)){
   ffmpeg -v error -y -ss $t -i "$out/S3_Corridor_preview_r02.mp4" -vf "scale=${w}:-2" -frames:v 1 -q:v 2 "$out/qa/t${t}_${w}.jpg"
   if ($LASTEXITCODE) {throw 'proof failed'}
  }
}
} finally {Pop-Location}


