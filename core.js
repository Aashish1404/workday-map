function calculate(start,n,week='60',extra=''){
  function parse(s){
    const date=new Date(s+'T00:00:00Z')
    if(!/^[1-9]\d{3}-\d\d-\d\d$/.test(s)||!Number.isFinite(+date)||date.toISOString().slice(0,10)!==s)
      throw Error('Enter a valid YYYY-MM-DD date with year 1000–9999.')
    return date
  }
  const date=parse(start)
  if(!Number.isInteger(n)||Math.abs(n)>1000||!['60','0','56',''].includes(week)) throw Error('Check the schedule and enter up to 1,000 whole working days.')
  const holidays=new Set(extra.split(/[\s,]+/).filter(Boolean))
  holidays.forEach(parse)
  const log=[]
  let key=start, remaining=Math.abs(n), skipped=0
  while(remaining){
    date.setUTCDate(date.getUTCDate()+Math.sign(n))
    if(date.getUTCFullYear()<1000||date.getUTCFullYear()>9999) throw Error('Date out of range.')
    key=date.toISOString().slice(0,10)
    const reason=week.includes(String(date.getUTCDay()))?'Weekly day off':holidays.has(key)?'Extra day off':''
    if(reason) skipped++
    else remaining--
    log.push(key+'   '+(reason||'Workday '+(Math.abs(n)-remaining)))
  }
  return {key,skipped,log}
}
if(typeof module!=='undefined') module.exports=calculate
