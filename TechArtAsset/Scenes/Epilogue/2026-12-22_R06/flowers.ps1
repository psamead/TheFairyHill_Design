$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
$pc='C:/photocraft-0.5.0/photocraft-cli.exe'
foreach($u in 1,2){
 $f="composite/Epilogue_E_U$u"
 $place=@{path=(Resolve-Path -LiteralPath ($f+'_shade_v1.png')).Path;center=@(960,540);fit=$false;scale=100}|ConvertTo-Json -Compress
 & $pc run ($f+'_base_v1.png') --cmd layer.setProps --params '{"name":"01 MJ flower"}' --cmd file.placeEmbedded --params $place --cmd layer.rasterize.smartObject --cmd layer.setProps --params '{"name":"02 edge shade"}' --out ($f+'_v1.pcraft') |Out-Null
 if($LASTEXITCODE){throw $u}
 & $pc convert ($f+'_v1.pcraft') ($f+'_v1.psd')
 & $pc convert ($f+'_v1.psd') "checks/reopened-$u.png"
 $info=(& $pc info ($f+'_v1.psd') --compact|ConvertFrom-Json)
 if($info.width -ne 1920 -or $info.height -ne 1080 -or $info.layers.Count -ne 2){throw 'layers'}
}
