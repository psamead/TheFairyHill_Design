$ErrorActionPreference='Stop'
$cli='C:/photocraft-0.5.0/photocraft-cli.exe'
$work=Join-Path $env:TEMP FH_eyes_R12_check
$old=Join-Path $PSScriptRoot '../../R05/Eyes'
$curve='{"points":[[0,0],[65,58],[120,97],[165,127],[204,161],[221,185],[245,235],[255,249]],"green":[[0,0],[100,102],[165,167],[250,250],[255,255]],"blue":[[0,0],[100,105],[165,171],[250,250],[255,255]]}'
$null=New-Item -ItemType Directory -Force $work
$rows=foreach($item in Get-ChildItem "$old/*_eye_v2.pcraft"){
 $id=$item.BaseName.Substring(0,4)
 $out=Join-Path $PSScriptRoot ($item.BaseName.Replace('_v2','_v3'))
 if(Test-Path "$out.pcraft"){throw "Existing $out"}
 $info=& $cli info $item.FullName --compact | ConvertFrom-Json
 if($info.layers[0].name -ne "01  Niamh - pearl grey" -or !$info.layers[0].selected -or $info.layers.Count -lt 2){throw $id}
 & $cli run $item.FullName --cmd image.adjustments.curves --params $curve --cmd layer.setProps --params '{"name":"01  Niamh - soft silver"}' --out "$out.pcraft" | Out-Null
 if($LASTEXITCODE){throw $id}
 & $cli convert "$out.pcraft" "$out.psd"
 & $cli convert "$out.pcraft" "$out.png"
 & $cli convert "$out.psd" "$work/$id-psd.png"
 if($LASTEXITCODE){throw $id}
 $psd=& $cli info "$out.psd" --compact | ConvertFrom-Json
 if($psd.width -ne $info.width -or $psd.height -ne $info.height -or $psd.layers.Count -ne $info.layers.Count -or $psd.layers[0].name -ne "01  Niamh - soft silver" -or ($psd.layers.name[1..($psd.layers.Count-1)] -join ',') -ne ($info.layers.name[1..($info.layers.Count-1)] -join ',') -or ($psd.layers.kind -join ',') -ne ($info.layers.kind -join ',')){throw ($psd|ConvertTo-Json -Depth 5)}
 $hashes=foreach($file in "$out.png","$work/$id-psd.png"){ & ffmpeg -v error -i $file -pix_fmt rgba -f md5 - }
 if($hashes.Count -ne 2 -or $hashes[0] -ne $hashes[1]){throw "$id PSD pixel mismatch"}
 Write-Host "$id verified $($hashes[0])"
 [ordered]@{key=$id;size=@($info.width,$info.height);eyeBounds=$info.layers[0].bounds;inputSHA256=(Get-FileHash $item.FullName).Hash;pngSHA256=(Get-FileHash "$out.png").Hash;layers=$psd.layers.name;psdReopenRGBA=$hashes[0]}
}
$rows|ConvertTo-Json -Depth 6 |Set-Content -Encoding utf8 "$PSScriptRoot/check.json"

