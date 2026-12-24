$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
$pc='C:/photocraft-0.5.0/photocraft-cli.exe'
$dir='character/pendant'
$parts=@(Get-ChildItem -LiteralPath $dir -Filter '*.png'|Sort-Object Name)
$cli=@('run',$parts[0].FullName,'--cmd','layer.setProps','--params','{"name":"01 OP01 original"}')
foreach($part in $parts[1..8]){
 $place=@{path=$part.FullName;center=@(570,505);fit=$false;scale=100}|ConvertTo-Json -Compress
 $props=@{name=$part.BaseName;visible=($part.BaseName.Substring(0,2) -notin '03','05')}|ConvertTo-Json -Compress
 $cli+=@('--cmd','file.placeEmbedded','--params',$place,'--cmd','layer.rasterize.smartObject','--cmd','layer.setProps','--params',$props)
}
$file='character/Niamh_OP01_pendant_v3'
& $pc @cli --out "$file.pcraft"|Out-Null
if($LASTEXITCODE){throw 'composition'}
& $pc convert "$file.pcraft" "$file.psd"
$info=(& $pc info "$file.psd" --compact|ConvertFrom-Json)
$info.layers|Format-Table name,id,visible
if($info.layers.Count -ne 9){throw 'check layer count'}
foreach($state in 'iron','welcome','ask'){
 $allowed=switch($state){'iron'{1,2,4,6,7,8,9};'welcome'{1,2,3,6,7,8,9};'ask'{1,2,5,6,7,8,9}}
 $cmdline=@('run',"$file.psd")
 foreach($layer in $info.layers){
  $id=[int]$layer.name.Substring(0,2)
  $select=@{layer=$layer.id}|ConvertTo-Json -Compress
  $visible=@{visible=($allowed -contains $id)}|ConvertTo-Json -Compress
  $cmdline+=@('--cmd','layer.select','--params',$select,'--cmd','layer.setProps','--params',$visible)
 }
 & $pc @cmdline --out "art/Niamh_OP01_$state.png"|Out-Null
 if($LASTEXITCODE){throw $state}
}
