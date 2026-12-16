param([Parameter(Mandatory=$true)][string]$Unity)
$ErrorActionPreference='Stop'
$fx=Join-Path $Unity 'Assets/_Project/Audio/SFX'
Push-Location $PSScriptRoot
try {
 $audio=(Resolve-Path '../../../TechArtAsset/Audio').Path
 $source="$audio/SFX/SFX_cross_pickup.ogg"
 $bg="$audio/Chapter_II/S3_TombCorridor_BGM_v1_loop.ogg"
 function Invoke-PreviewMix {
    & ffmpeg -v error -y @args
    if ($LASTEXITCODE) {throw 'FFmpeg preview mix failed'}
 }
 Invoke-PreviewMix -i $source -af 'atrim=0:0.49,afade=t=out:st=0.395:d=0.095' -ar 48000 '-c:a' pcm_s16le Pickup_front_v1.wav
 Invoke-PreviewMix -i cue_silent.mp4 -i Pickup_front_v1.wav -filter_complex 'anullsrc=r=48000:cl=stereo:d=14.4[bed];[1:a]volume=0.70,asplit=2[x][y];[x]adelay=260:all=1[x1];[y]adelay=3860:all=1[y1];[bed][x1][y1]amix=inputs=3:duration=first:normalize=0[a]' -map 0:v -map '[a]' '-c:v' copy '-c:a' aac -ar 48000 '-b:a' 192k -movflags +faststart R07_pickups_hints_v1.mp4
 $chains=@('[1:a]aresample=48000,atrim=duration=23.4,asetpts=PTS-STARTPTS,volume=0.21,afade=t=in:d=0.35,afade=t=out:st=22.3:d=1.1[bed]','[2:a]volume=0.53,adelay=75:all=1[door]','[3:a]volume=0.54,adelay=5650:all=1[star]','[4:a]asplit=5[a0][a1][a2][a3][a4]')
 for($i=0;$i -lt 5;$i++){
  $delay=14900+320*$i
  $gain=(.51-.05*$i).ToString('F2',[System.Globalization.CultureInfo]::InvariantCulture)
  $chains+="[a$i]volume=$gain,adelay=${delay}:all=1[f$i]"
 }
 $chains+='[bed][door][star][f0][f1][f2][f3][f4]amix=inputs=8:normalize=0,alimiter=limit=0.90:level=false[mix]'
 Invoke-PreviewMix -i light_silent.mp4 -ss 10.98 -i $bg -i "$fx/S3_Door.wav" -i "$fx/S3_Answer.wav" -i "$fx/S3_Ignition.wav" -filter_complex ($chains -join ';') -map 0:v -map '[mix]' '-c:v' copy '-c:a' aac -ar 48000 '-b:a' 192k -movflags +faststart R07_corridor_light_v1.mp4
} finally {Pop-Location}




