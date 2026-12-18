const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const modal=$("#modal"), body=$("#toolBody"), title=$("#modalTitle"), toast=$("#toast");
$("#year").textContent=new Date().getFullYear();
function notify(t){toast.textContent=t;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2400)}
function field(label,id,type="number",placeholder=""){return `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="${type}" ${placeholder?`placeholder="${placeholder}"`:""}></div>`}
function select(label,id,opts){return `<div class="field"><label for="${id}">${label}</label><select id="${id}">${opts.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join("")}</select></div>`}
function result(id,html){$( "#"+id).innerHTML=html}
function openTool(key){
 const names={calculator:"Calculator",unit:"Unit Converter",currency:"Currency Converter",age:"Age Calculator",word:"Word to PDF",weather:"Weather Forecast",bmi:"BMI Calculator"};
 title.textContent=names[key]; let html="";
 if(key==="calculator") html=`<div class="field"><label for="calcDisplay">Expression</label><input id="calcDisplay" placeholder="Example: (125 + 75) / 2"></div><button class="action-btn" id="calcBtn">Calculate</button><div id="calcResult"></div><p class="hint">Supports +, −, ×, ÷, brackets, decimals and percentages. Avoid entering anything other than a mathematical expression.</p>`;
 if(key==="unit") html=`<div class="form-grid">${select("Category","unitType",[["length","Length"],["weight","Weight"],["temperature","Temperature"]])}${select("From","unitFrom",[]) }${select("To","unitTo",[])}</div>${field("Value","unitValue")}<button class="action-btn" id="unitBtn">Convert</button><div id="unitResult"></div>`;
 if(key==="currency") html=`<div class="form-grid">${select("From currency","curFrom",[["USD","USD"],["EUR","EUR"],["GBP","GBP"],["PKR","PKR"],["AED","AED"],["SAR","SAR"],["INR","INR"],["CAD","CAD"],["AUD","AUD"],["JPY","JPY"],["CNY","CNY"]])}${select("To currency","curTo",[["PKR","PKR"],["USD","USD"],["EUR","EUR"],["GBP","GBP"],["AED","AED"],["SAR","SAR"],["INR","INR"],["CAD","CAD"],["AUD","AUD"],["JPY","JPY"],["CNY","CNY"]])}</div>${field("Amount","curAmount")}<button class="action-btn" id="curBtn">Get exchange rate</button><div id="curResult"></div><p class="hint">Rates are retrieved from the Frankfurter public API. Actual bank or card rates may differ.</p>`;
 if(key==="age") html=`${field("Date of birth","dob","date")}${field("Calculate age on (optional)","ageOn","date")}<button class="action-btn" id="ageBtn">Calculate age</button><div id="ageResult"></div>`;
 if(key==="word") html=`<div class="field"><label for="docxFile">Choose a Word document (.docx)</label><input id="docxFile" type="file" accept=".docx"></div><button class="action-btn" id="pdfBtn">Convert to PDF</button><div id="wordResult"></div><p class="hint">Conversion runs in your browser using third-party open-source libraries loaded from CDNs. Complex layouts may not convert exactly. Do not upload confidential documents to an untrusted device.</p>`;
 if(key==="weather") html=`<div class="field"><label for="weatherCity">City or town</label><input id="weatherCity" placeholder="e.g. Islamabad"></div><button class="action-btn" id="weatherBtn">Get forecast</button><div id="weatherResult"></div><p class="hint">Weather data and geocoding are provided by Open-Meteo. Internet access is required.</p>`;
 if(key==="bmi") html=`<div class="form-grid">${field("Height (cm)","height")}${field("Weight (kg)","weight")}</div><button class="action-btn" id="bmiBtn">Calculate BMI</button><div id="bmiResult"></div><p class="hint">BMI is a screening measure for adults, not a diagnosis. It is not suitable for assessing children or pregnancy.</p>`;
 body.innerHTML=html;modal.hidden=false;document.body.style.overflow="hidden";
 if(key==="unit"){setupUnits();$("#unitBtn").onclick=convertUnit}
 if(key==="calculator")$("#calcBtn").onclick=()=>{let exp=$("#calcDisplay").value.trim();if(!/^[0-9+\-*/().%\s]+$/.test(exp)||!exp){result("calcResult",`<div class="result">Enter a valid arithmetic expression.</div>`);return}try{let safe=exp.replace(/(\d+(?:\.\d+)?)%/g,"($1/100)");let v=Function('"use strict";return ('+safe+')')();result("calcResult",Number.isFinite(v)?`<div class="result">Result: <b>${v.toLocaleString(undefined,{maximumFractionDigits:10})}</b></div>`:`<div class="result">Cannot calculate this expression.</div>`)}catch{result("calcResult",`<div class="result">Please check the expression.</div>`)}};
 if(key==="currency")$("#curBtn").onclick=currencyConvert;
 if(key==="age")$("#ageBtn").onclick=ageCalc;
 if(key==="bmi")$("#bmiBtn").onclick=bmiCalc;
 if(key==="weather")$("#weatherBtn").onclick=weather;
 if(key==="word")$("#pdfBtn").onclick=wordToPdf;
}
$$(".tool-card").forEach(b=>b.addEventListener("click",()=>openTool(b.dataset.tool)));
$("#closeModal").onclick=closeModal;modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeModal()});
function closeModal(){modal.hidden=true;document.body.style.overflow=""}
$$(".chip").forEach(c=>c.onclick=()=>{$$(".chip").forEach(x=>x.classList.remove("active"));c.classList.add("active");filterTools()});
$("#toolSearch").addEventListener("input",filterTools);
function filterTools(){let q=$("#toolSearch").value.toLowerCase(),cat=$(".chip.active").dataset.filter,n=0;$$(".tool-card").forEach(c=>{let show=(cat==="all"||c.dataset.category===cat)&&c.innerText.toLowerCase().includes(q);c.hidden=!show;if(show)n++});$("#noResults").hidden=n>0}
const units={length:{Meter:1,Kilometer:1000,Centimeter:.01,Millimeter:.001,Mile:1609.344,Foot:.3048,Inch:.0254},weight:{Kilogram:1,Gram:.001,Milligram:.000001,Pound:.45359237,Ounce:.028349523125},temperature:{Celsius:"c",Fahrenheit:"f",Kelvin:"k"}};
function setupUnits(){function fill(){let type=$("#unitType").value,keys=Object.keys(units[type]);["unitFrom","unitTo"].forEach(id=>$( "#"+id).innerHTML=keys.map((k,i)=>`<option ${((id==="unitFrom"&&i===0)||(id==="unitTo"&&i===1))?"selected":""}>${k}</option>`).join(""))}$("#unitType").onchange=fill;fill()}
function convertUnit(){let type=$("#unitType").value,a=$("#unitFrom").value,b=$("#unitTo").value,v=Number($("#unitValue").value);if(!Number.isFinite(v)){result("unitResult",`<div class="result">Enter a valid value.</div>`);return}let out;if(type==="temperature"){let c=a==="Celsius"?v:a==="Fahrenheit"?(v-32)*5/9:v-273.15;out=b==="Celsius"?c:b==="Fahrenheit"?c*9/5+32:c+273.15}else out=v*units[type][a]/units[type][b];result("unitResult",`<div class="result">${v} ${a} = <b>${out.toLocaleString(undefined,{maximumFractionDigits:8})} ${b}</b></div>`)}

async function currencyConvert(){
 let a=$("#curFrom").value;
 let b=$("#curTo").value;
 let v=Number($("#curAmount").value);

 if(!(v>0)){
  result("curResult",`<div class="result">Enter an amount greater than zero.</div>`);
  return;
 }

 if(a===b){
  result("curResult",`<div class="result">${v.toLocaleString()} ${a} = <b>${v.toLocaleString()} ${b}</b><br><small>Rate: 1 ${a} = 1 ${b}</small></div>`);
  return;
 }

 result("curResult",`<div class="result">Fetching latest available rate…</div>`);

 try{
  let r=await fetch(`https://api.frankfurter.dev/v1/latest?base=${a}&symbols=${b}`);

  if(!r.ok) throw Error("API request failed");

  let d=await r.json();
  let rate=d.rates?.[b];

  if(!Number.isFinite(rate)) throw Error("Rate unavailable");

  result("curResult",`<div class="result">${v.toLocaleString()} ${a} = <b>${(v*rate).toLocaleString(undefined,{maximumFractionDigits:4})} ${b}</b><br><small>Rate: 1 ${a} = ${rate} ${b} · Date: ${d.date}</small></div>`);

 }catch(e){
  result("curResult",`<div class="result">Unable to retrieve exchange rates. Please check your internet connection and try again.</div>`);
 }
}
function ageCalc(){let dob=$("#dob").value,end=$("#ageOn").value?new Date($("#ageOn").value+"T12:00:00"):new Date();if(!dob){result("ageResult",`<div class="result">Please enter your date of birth.</div>`);return}let start=new Date(dob+"T12:00:00");if(start>end){result("ageResult",`<div class="result">Date of birth cannot be in the future.</div>`);return}let y=end.getFullYear()-start.getFullYear(),m=end.getMonth()-start.getMonth(),d=end.getDate()-start.getDate();if(d<0){m--;d+=new Date(end.getFullYear(),end.getMonth(),0).getDate()}if(m<0){y--;m+=12}let days=Math.floor((end-start)/86400000);result("ageResult",`<div class="result">Your age is <b>${y} years, ${m} months and ${d} days</b>.<br>Total days lived: ${days.toLocaleString()}.</div>`)}
function bmiCalc(){let h=Number($("#height").value)/100,w=Number($("#weight").value);if(!(h>0&&w>0)){result("bmiResult",`<div class="result">Enter valid height and weight.</div>`);return}let bmi=w/(h*h),cat=bmi<18.5?"Underweight":bmi<25?"Healthy weight":bmi<30?"Overweight":"Obesity range";result("bmiResult",`<div class="result">Your BMI: <b>${bmi.toFixed(1)}</b><br>Adult BMI category: <b>${cat}</b></div>`)}
async function weather(){let city=$("#weatherCity").value.trim();if(!city){result("weatherResult",`<div class="result">Enter a city or town.</div>`);return}result("weatherResult",`<div class="result">Looking up location and forecast…</div>`);try{let g=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);let gd=await g.json();if(!gd.results?.length)throw Error("Location not found");let p=gd.results[0];let r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${p.latitude}&longitude=${p.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`);let d=await r.json(),c=d.current,days=d.daily.time.slice(0,4).map((dt,i)=>`<div class="weather-day">${new Date(dt+"T12:00:00").toLocaleDateString("en",{weekday:"short"})}<b>${Math.round(d.daily.temperature_2m_max[i])}° / ${Math.round(d.daily.temperature_2m_min[i])}°</b></div>`).join("");result("weatherResult",`<div class="weather-card"><b>${p.name}${p.country?`, ${p.country}`:""}</b><div class="weather-main">${Math.round(c.temperature_2m)}°C</div><div class="hint">Feels like ${Math.round(c.apparent_temperature)}°C · Humidity ${c.relative_humidity_2m}% · Wind ${c.wind_speed_10m} km/h</div><div class="weather-days">${days}</div></div>`)}catch(e){result("weatherResult",`<div class="result">${e.message==="Location not found"?"Location not found. Try another city.":"Could not load weather. Check your connection and try again."}</div>`)}}
async function wordToPdf(){let f=$("#docxFile").files[0];if(!f){result("wordResult",`<div class="result">Select a .docx file first.</div>`);return}if(!window.mammoth||!window.html2pdf){result("wordResult",`<div class="result">Conversion libraries could not load. Check your internet connection.</div>`);return}result("wordResult",`<div class="result">Converting document…</div>`);try{let ab=await f.arrayBuffer(),converted=await mammoth.convertToHtml({arrayBuffer:ab});let wrap=document.createElement("div");wrap.style.cssText="padding:28px;font-family:Arial;color:#111;font-size:12pt;line-height:1.5";wrap.innerHTML=converted.value;await html2pdf().set({margin:12,filename:f.name.replace(/\.docx$/i,"")+".pdf",image:{type:"jpeg",quality:.96},html2canvas:{scale:2,useCORS:true},jsPDF:{unit:"mm",format:"a4",orientation:"portrait"}}).from(wrap).save();result("wordResult",`<div class="result">PDF generated. Check your downloads folder.</div>`)}catch{result("wordResult",`<div class="result">Conversion failed. Try a different DOCX file.</div>`)}}
