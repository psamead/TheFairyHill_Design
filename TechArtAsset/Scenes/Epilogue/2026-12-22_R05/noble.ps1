$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
$pc='C:/photocraft-0.5.0/photocraft-cli.exe'
$cli=@('run','layers/shirt.png','--cmd','layer.setProps','--params','{"name":"01 Straight sleeve and tunic"}')
foreach($el in @(@('mantle','02 Lowered cloak over sleeve'),@('portrait','03 U2 fixed head clasp and mantle'),@('jacket','04 V-front inner jacket'),@('forearm','05 U2 offered hand and bent sleeve'))){
 $place=@{path=(Resolve-Path -LiteralPath "layers/$($el[0]).png").Path;center=@(1080,1060);fit=$false;scale=100}|ConvertTo-Json -Compress
 $props=@{name=$el[1];visible=$true}|ConvertTo-Json -Compress
 $cli+=@('--cmd','file.placeEmbedded','--params',$place,'--cmd','layer.rasterize.smartObject','--cmd','layer.setProps','--params',$props)
}
& $pc @cli --out Noble_B_U2.pcraft
if($LASTEXITCODE){throw 'composition'}
& $pc convert Noble_B_U2.pcraft Noble_B_U2.psd
& $pc convert Noble_B_U2.psd checks/reopened.png
& $pc run Noble_B_U2.psd --cmd layer.setProps --params '{"visible":false}' --out checks/hidden.png
foreach($fmt in 'pcraft','psd'){
 $info=(& $pc info "Noble_B_U2.$fmt" --compact|ConvertFrom-Json)
 $info.layers|Format-Table name,visible,kind,bounds
 if($info.width -ne 2160 -or $info.height -ne 2120 -or $info.layers.Count -ne 5){throw 'layers or dimensions'}
}



