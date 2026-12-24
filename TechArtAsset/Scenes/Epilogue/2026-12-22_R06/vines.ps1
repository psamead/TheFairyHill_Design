$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
$pc='C:/photocraft-0.5.0/photocraft-cli.exe'
$f='composite/Epilogue_A_ivy_U4_v1'
$cli=@('run','composite/A_ivy_stone.png','--cmd','layer.setProps','--params','{"name":"01 Stone U4 fixed camera"}')
foreach($part in @('vines','shade')){
 $place=@{path=(Resolve-Path -LiteralPath "composite/A_ivy_$part.png").Path;center=@(960,540);fit=$false;scale=100}|ConvertTo-Json -Compress
 $props=@{name=$(if($part -eq 'vines'){'02 U4 ivy and shadow'}else{'03 edge shade'});visible=$true}|ConvertTo-Json -Compress
 $cli+=@('--cmd','file.placeEmbedded','--params',$place,'--cmd','layer.rasterize.smartObject','--cmd','layer.setProps','--params',$props)
}
& $pc @cli --out "$f.pcraft"|Out-Null
if($LASTEXITCODE){throw $f}
& $pc convert "$f.pcraft" "$f.psd"
& $pc convert "$f.psd" checks/reopened-ivy.png
$info=(& $pc info "$f.psd" --compact|ConvertFrom-Json)
if($info.width -ne 1920 -or $info.height -ne 1080 -or $info.layers.Count -ne 3){throw 'layer mismatch'}
