/* حساب مواقيت الصلاة محليًا (خوارزمية PrayTimes) — بدون إنترنت */
(function(global){
  var DEG=Math.PI/180;
  function sin(d){return Math.sin(d*DEG);} function cos(d){return Math.cos(d*DEG);} function tan(d){return Math.tan(d*DEG);}
  function asin(x){return Math.asin(x)/DEG;} function acos(x){return Math.acos(x)/DEG;}
  function atan2(y,x){return Math.atan2(y,x)/DEG;} function acot(x){return Math.atan(1/x)/DEG;}
  function fixAngle(a){return ((a%360)+360)%360;} function fixHour(a){return ((a%24)+24)%24;}
  function julian(y,m,d){ if(m<=2){y-=1;m+=12;} var A=Math.floor(y/100),B=2-A+Math.floor(A/4);
    return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5; }
  function sunPosition(jd){ var D=jd-2451545.0, g=fixAngle(357.529+0.98560028*D), q=fixAngle(280.459+0.98564736*D);
    var L=fixAngle(q+1.915*sin(g)+0.020*sin(2*g)), e=23.439-0.00000036*D;
    var RA=fixHour(atan2(cos(e)*sin(L),cos(L))/15); var eqt=q/15-RA; var decl=asin(sin(e)*sin(L));
    return {decl:decl,eqt:eqt}; }
  function midDay(jd,t){ return fixHour(12-sunPosition(jd+t).eqt); }
  function sunAngleTime(jd,angle,t,lat,dir){ var d=sunPosition(jd+t).decl;
    var x=(-sin(angle)-sin(d)*sin(lat))/(cos(d)*cos(lat));
    if(x>1||x<-1) return NaN;
    var h=acos(x)/15; return midDay(jd,t)+(dir==='ccw'?-h:h); }
  function asrTime(jd,factor,t,lat){ var d=sunPosition(jd+t).decl;
    var angle=-acot(factor+tan(Math.abs(lat-d))); return sunAngleTime(jd,angle,t,lat); }
  function compute(date,opt){
    var lat=opt.lat, lng=opt.lng, tz=opt.tz;
    var fajrA=opt.fajrAngle||19.5, ishaA=opt.ishaAngle||17.5, imsakMin=(opt.imsakMin==null?10:opt.imsakMin);
    var jd=julian(date.getFullYear(),date.getMonth()+1,date.getDate())-lng/(15*24);
    var conv=function(t){ return t+tz-lng/15; };
    var dhuhr=midDay(jd,0.5), sunrise=sunAngleTime(jd,0.833,0.5,lat,'ccw'), sunset=sunAngleTime(jd,0.833,0.5,lat);
    var fajr=sunAngleTime(jd,fajrA,0.5,lat,'ccw'), isha=sunAngleTime(jd,ishaA,0.5,lat), asr=asrTime(jd,1,0.5,lat);
    var r={ fajr:conv(fajr), sunrise:conv(sunrise), dhuhr:conv(dhuhr), asr:conv(asr), maghrib:conv(sunset), isha:conv(isha) };
    r.imsak=r.fajr-imsakMin/60;
    return r;
  }
  function fmt(h){ if(isNaN(h)) return '—'; var t=fixHour(h); var hh=Math.floor(t), mm=Math.round((t-hh)*60);
    if(mm===60){mm=0;hh=(hh+1)%24;} var ap=hh<12?'ص':'م'; var h12=hh%12; if(h12===0)h12=12;
    return h12+':'+(mm<10?'0':'')+mm+' '+ap; }
  global.PrayerCalc={compute:compute,fmt:fmt,fixHour:fixHour};
})(typeof window!=='undefined'?window:global);
