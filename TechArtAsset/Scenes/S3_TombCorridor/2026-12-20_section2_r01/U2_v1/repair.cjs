const [pc,src,out]=process.argv.slice(2),args=['run',src];
function add(k,o){args.push('--cmd',k);if(o)args.push('--params',JSON.stringify(o))}
add('layer.renameLayer',{name:'00  Original U2'});
let ix=0;
const x=v=>3500+Math.round(v/.6),y=v=>950+Math.round(v/.6);
function patch(name,dx,dy,r,pts){
 if(ix++)add('layer.selectBelow');
 const xx=pts.map(([a,b])=>x(a)),yy=pts.map(([a,b])=>y(b)),left=Math.min(...xx)-70,top=Math.min(...yy)-70;
 dx=Math.round(dx/.6);dy=Math.round(dy/.6);
 add('select.rect',{x:left-dx,y:top-dy,width:Math.max(...xx)-left+70,height:Math.max(...yy)-top+70});
 add('layer.new.layerViaCopy');add('select.deselect');add('layer.renameLayer',{name});
 add('layer.translate',{dx,dy});
 add('select.lasso',{points:xx.map((a,i)=>[a,yy[i]]),feather:r});
 add('layer.layerMask.revealSelection');add('select.deselect')
}
patch('03  Upper grain',65,99,14,[[252,239],[312,211],[435,231],[594,310],[570,376],[477,354],[334,299]]);
patch('02  Pale lower grain',35,-92,12,[[474,291],[538,263],[721,317],[870,378],[866,403],[814,398],[875,444],[858,477],[687,416],[543,381]]);
patch('01  Hairline',-94,-109,16,[[351,292],[411,290],[452,431],[507,544],[445,564],[391,457]]);
args.push('--out',out);
require('child_process').execFileSync(pc,args,{stdio:'inherit'});


