const get=id=>document.getElementById(id)
const form=get('form'), result=get('result'), details=get('details')
function render(){
  details.replaceChildren()
  result.hidden=false
  try{
    get('summary').textContent=show()
    result.querySelector('nav').hidden=false
  }catch(error){
    details.replaceChildren()
    get('summary').textContent=error.message
    result.querySelector('nav').hidden=true
  }
}
form.onsubmit=e=>{e.preventDefault();render()}
form.oninput=()=>result.hidden=true
form.onreset=()=>result.hidden=true
get('demo').onclick=()=>{example();render()}
get('save').onclick=()=>{
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([get('summary').innerText+'\n'+details.innerText],{type:'text/plain;charset=utf-8'}))
  link.download='report.txt'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
function example(){
  get('start').value='2027-01-08'
  get('days').value=3
  get('week').value='60'
  get('off').value='2027-01-11'
}
function show(){
  const start=get('start').value
  const {key,skipped,log}=calculate(start,Number(get('days').value),get('week').value,get('off').value)
  details.textContent=['Start   '+start,...log].join('\n')
  return key+'  ·  '+skipped+' days skipped'
}
