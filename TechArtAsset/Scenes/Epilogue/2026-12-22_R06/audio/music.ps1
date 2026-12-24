$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
$media='../../../../../TechArtAsset/Audio/Chapter_II'
$inputFile='../../../../../MJ_ref/Music/Chapter_II/Epilogue_At_the_Edge_of_the_Wood_v1.mp3'
$out="$media/Epilogue_At_the_Edge_of_the_Wood_cue_v1"
$filter='[0:a]asplit=2[body][tail];[body]atrim=start=8:end=39.8,asetpts=PTS-STARTPTS,afade=t=in:d=0.4[a];[tail]atrim=start=57.0:end=62.0,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=1.1:c1=tri:c2=tri,afade=t=out:st=34.4:d=1.3,volume=-4dB[out]'
ffmpeg -y -v error -i $inputFile -filter_complex $filter -map '[out]' -ar 44100 -c:a pcm_s16le "$out.wav"
if($LASTEXITCODE){throw "WAV failed"}
ffmpeg -y -v error -i "$out.wav" -c:a libvorbis -q:a 6 "$out.ogg"
if($LASTEXITCODE){throw "OGG failed"}
ffprobe -v error -show_entries format=duration -of csv=p=0 "$out.ogg"
