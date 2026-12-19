function nums(s,n){const a=s.trim().split(/[,\n]/);if((n&&a.length!==n)||a.some(x=>!x.trim()||!Number.isFinite(+x)||+x<0))throw Error('Check the number of values and use nonnegative numbers');return a.map(Number)}

function round(x){if(!Number.isFinite(x))throw Error('Numbers outside supported range');return +x.toFixed(8)}

function run(s){
 let total=0,peak=0,dd=0,wins=0;const rows=s.trim().split(/\r?\n/)
 for(const line of rows){const a=line.split(',');if(a.length!==2||!a[0].trim()||!a[1].trim()||!Number.isFinite(+a[1]))throw Error('Expected symbol,net USD')
 total+=+a[1];peak=Math.max(peak,total);dd=Math.max(dd,peak-total);wins+=+a[1]>0}
 return [['Closed trades',rows.length],['Net USD',round(total)],['Win rate %',round(100*wins/rows.length)],['Max drawdown USD',round(dd)]]
}
if(typeof module!=="undefined")module.exports=run;
