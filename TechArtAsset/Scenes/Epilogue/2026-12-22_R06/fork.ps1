$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
$pc='C:/photocraft-0.5.0/photocraft-cli.exe'
$dir='composite'
$file="$dir/Epilogue_D_U3_v1"
$cli=@('run',"$dir/01-forest.png",'--cmd','layer.setProps','--params','{"name":"01 Forest U3"}')
foreach($part in '02-shade','03-left','04-right'){
 $place=@{path=(Resolve-Path -LiteralPath "$dir/$part.png").Path;center=@(960,540);fit=$false;scale=100}|ConvertTo-Json -Compress
 $props=@{name=$part;visible=$true}|ConvertTo-Json -Compress
 $cli+=@('--cmd','file.placeEmbedded','--params',$place,'--cmd','layer.rasterize.smartObject','--cmd','layer.setProps','--params',$props)
}
& $pc @cli --out "$file.pcraft"|Out-Null
if($LASTEXITCODE){throw 'composition'}
& $pc convert "$file.pcraft" "$file.psd"
& $pc convert "$file.psd" "$file.png"
foreach($fmt in 'pcraft','psd'){
 $info=(& $pc info "$file.$fmt" --compact|ConvertFrom-Json)
 $info.layers.name -join ','
 if($info.width -ne 1920 -or $info.height -ne 1080 -or $info.layers.Count -ne 4){throw 'layers or dimensions'}
}
