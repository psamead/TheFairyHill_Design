$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
$pc='C:/photocraft-0.5.0/photocraft-cli.exe'
$tmp=Join-Path $env:TEMP 's3p16'
$base='S3_corridor_01b_U3_cold_v1'
function Invoke-PhotoCraftChecked([string[]]$paramsList){
  & $pc @paramsList
  if($LASTEXITCODE){throw "PhotoCraft $LASTEXITCODE"}
}
$cli=@('run','../S3_corridor_01b_cross_pulse_r03_U3_download_v1.png','--cmd','layer.setProps','--params','{"name":"01  MJ U3 source"}')
foreach($el in @(
  @("$tmp/Ice.png",'02  Frost palette',2912,1632,$true),
  @("$tmp/Air.png",'03  Sky blue behind curls',2912,1632,$true),
  @("$tmp/Light.png",'04  White tunic and cast shadow',2912,1632,$true),
  @("$tmp/Core.png",'05  Cyan ember',2864,1656,$true),
  @('01b_Arc_cyan_v1.png','06  Broken arc',2864,1656,$false),
  @('01b_Ring_cyan_v1.png','07  Lens ring',2864,1656,$false),
  @('01b_Star_cyan_v1.png','08  Cross flash',2864,1656,$false))){
  $place=@{path=(Resolve-Path -LiteralPath $el[0]).Path;center=@($el[2],$el[3]);fit=$false;scale=100}|ConvertTo-Json -Compress
  $props=@{name=$el[1];visible=$el[4]}|ConvertTo-Json -Compress
  $cli+=@('--cmd','file.placeEmbedded','--params',$place,'--cmd','layer.rasterize.smartObject','--cmd','layer.setProps','--params',$props)
}
Invoke-PhotoCraftChecked ($cli+@('--out',"$base.pcraft"))
foreach($fmt in 'png','psd'){Invoke-PhotoCraftChecked @('convert',"$base.pcraft","$base.$fmt")}
Invoke-PhotoCraftChecked @('convert',"$base.psd","$tmp/reopen.png")
foreach($fmt in 'pcraft','psd'){
 $info=(& $pc info "$base.$fmt" --compact|ConvertFrom-Json)
 $info.layers|Format-Table name,visible,kind,bounds
 if($info.width -ne 5824 -or $info.height -ne 3264 -or $info.layers.Count -ne 8){throw 'layers or dimensions'}
 $info|ConvertTo-Json -Depth 10 |Set-Content "$tmp/check_$fmt.json" -Encoding UTF8
}
ffmpeg -loglevel error -y -i "$base.png" -vf scale=1456:816 -frames:v 1 "$tmp/sample.png"
