function show(){
const mass=12,density=0.997,area=8,time=20;
const volL=mass/density;
const volm3=volL/1000;
const sec=time*60;
const flux=volm3/area/sec;
document.getElementById('out').innerText=
`Density = kg/L = Mass/Volume

Volume = Mass/Density

12 kg × (1 L / 0.997 kg)

kg ตัดกับ kg

= ${volL.toFixed(3)} L

แปลงหน่วย:
${volL.toFixed(3)} L × (1 m³ / 1000 L)
= ${volm3.toFixed(5)} m³

เวลา:
20 min × (60 s / 1 min)
= ${sec} s

Flux = Volume/(Area×Time)
= ${flux.toExponential(3)} m³/(m²·s)`;}