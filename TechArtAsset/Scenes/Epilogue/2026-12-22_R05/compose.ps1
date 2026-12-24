$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
$pc='C:/photocraft-0.5.0/photocraft-cli.exe'
foreach($u in 4,3){
 foreach($i in 0,1){
  $dir="composite/U$u"
  $base="$dir/Epilogue_U${u}_0$($i+1)_v1"
  $cli=@('run',"$dir/$i-stone.png",'--cmd','layer.setProps','--params','{"name":"01 MJ stone"}')
  $parts=if($i){@('light','niamh','shade')}else{@('vines','shade')}
  $n=1
  foreach($part in $parts){
   $n++
   $place=@{path=(Resolve-Path -LiteralPath "$dir/$i-$part.png").Path;center=@(960,540);fit=$false;scale=100}|ConvertTo-Json -Compress
   $props=@{name="0$n $part";visible=$true}|ConvertTo-Json -Compress
   $cli+=@('--cmd','file.placeEmbedded','--params',$place,'--cmd','layer.rasterize.smartObject','--cmd','layer.setProps','--params',$props)
  }
  & $pc @cli --out "$base.pcraft" |Out-Null
  if($LASTEXITCODE){throw $base}
  & $pc convert "$base.pcraft" "$base.psd"
  & $pc convert "$base.psd" "$dir/$i-check.png"
  foreach($ext in 'pcraft','psd'){
    $info=(& $pc info "$base.$ext" --compact|ConvertFrom-Json)
    $info.layers.name -join ','
    if($info.width -ne 1920 -or $info.height -ne 1080 -or $info.layers.Count -ne $n){throw $base}
  }
 }
}
