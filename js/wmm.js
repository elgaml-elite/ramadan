/* WMM — نموذج المجال المغناطيسي الأرضي (WMM-2025، NOAA/NCEI، صلاحية ٢٠٢٥–٢٠٣٠)
   بنستخدمه عشان نحوّل اتجاه البوصلة (شمال مغناطيسي) للشمال الحقيقي.
   الكود ده نقل مباشر لخوارزمية NOAA المرجعية (geomag.c). */
(function(){
  var EPOCH=2025.0, MAXORD=12, SIZE=13;
  var COF = [
  [1,0,-29351.8,0.0,12.0,0.0],
  [1,1,-1410.8,4545.4,9.7,-21.5],
  [2,0,-2556.6,0.0,-11.6,0.0],
  [2,1,2951.1,-3133.6,-5.2,-27.7],
  [2,2,1649.3,-815.1,-8.0,-12.1],
  [3,0,1361.0,0.0,-1.3,0.0],
  [3,1,-2404.1,-56.6,-4.2,4.0],
  [3,2,1243.8,237.5,0.4,-0.3],
  [3,3,453.6,-549.5,-15.6,-4.1],
  [4,0,895.0,0.0,-1.6,0.0],
  [4,1,799.5,278.6,-2.4,-1.1],
  [4,2,55.7,-133.9,-6.0,4.1],
  [4,3,-281.1,212.0,5.6,1.6],
  [4,4,12.1,-375.6,-7.0,-4.4],
  [5,0,-233.2,0.0,0.6,0.0],
  [5,1,368.9,45.4,1.4,-0.5],
  [5,2,187.2,220.2,0.0,2.2],
  [5,3,-138.7,-122.9,0.6,0.4],
  [5,4,-142.0,43.0,2.2,1.7],
  [5,5,20.9,106.1,0.9,1.9],
  [6,0,64.4,0.0,-0.2,0.0],
  [6,1,63.8,-18.4,-0.4,0.3],
  [6,2,76.9,16.8,0.9,-1.6],
  [6,3,-115.7,48.8,1.2,-0.4],
  [6,4,-40.9,-59.8,-0.9,0.9],
  [6,5,14.9,10.9,0.3,0.7],
  [6,6,-60.7,72.7,0.9,0.9],
  [7,0,79.5,0.0,-0.0,0.0],
  [7,1,-77.0,-48.9,-0.1,0.6],
  [7,2,-8.8,-14.4,-0.1,0.5],
  [7,3,59.3,-1.0,0.5,-0.8],
  [7,4,15.8,23.4,-0.1,0.0],
  [7,5,2.5,-7.4,-0.8,-1.0],
  [7,6,-11.1,-25.1,-0.8,0.6],
  [7,7,14.2,-2.3,0.8,-0.2],
  [8,0,23.2,0.0,-0.1,0.0],
  [8,1,10.8,7.1,0.2,-0.2],
  [8,2,-17.5,-12.6,0.0,0.5],
  [8,3,2.0,11.4,0.5,-0.4],
  [8,4,-21.7,-9.7,-0.1,0.4],
  [8,5,16.9,12.7,0.3,-0.5],
  [8,6,15.0,0.7,0.2,-0.6],
  [8,7,-16.8,-5.2,-0.0,0.3],
  [8,8,0.9,3.9,0.2,0.2],
  [9,0,4.6,0.0,-0.0,0.0],
  [9,1,7.8,-24.8,-0.1,-0.3],
  [9,2,3.0,12.2,0.1,0.3],
  [9,3,-0.2,8.3,0.3,-0.3],
  [9,4,-2.5,-3.3,-0.3,0.3],
  [9,5,-13.1,-5.2,0.0,0.2],
  [9,6,2.4,7.2,0.3,-0.1],
  [9,7,8.6,-0.6,-0.1,-0.2],
  [9,8,-8.7,0.8,0.1,0.4],
  [9,9,-12.9,10.0,-0.1,0.1],
  [10,0,-1.3,0.0,0.1,0.0],
  [10,1,-6.4,3.3,0.0,0.0],
  [10,2,0.2,0.0,0.1,-0.0],
  [10,3,2.0,2.4,0.1,-0.2],
  [10,4,-1.0,5.3,-0.0,0.1],
  [10,5,-0.6,-9.1,-0.3,-0.1],
  [10,6,-0.9,0.4,0.0,0.1],
  [10,7,1.5,-4.2,-0.1,0.0],
  [10,8,0.9,-3.8,-0.1,-0.1],
  [10,9,-2.7,0.9,-0.0,0.2],
  [10,10,-3.9,-9.1,-0.0,-0.0],
  [11,0,2.9,0.0,0.0,0.0],
  [11,1,-1.5,0.0,-0.0,-0.0],
  [11,2,-2.5,2.9,0.0,0.1],
  [11,3,2.4,-0.6,0.0,-0.0],
  [11,4,-0.6,0.2,0.0,0.1],
  [11,5,-0.1,0.5,-0.1,-0.0],
  [11,6,-0.6,-0.3,0.0,-0.0],
  [11,7,-0.1,-1.2,-0.0,0.1],
  [11,8,1.1,-1.7,-0.1,-0.0],
  [11,9,-1.0,-2.9,-0.1,0.0],
  [11,10,-0.2,-1.8,-0.1,0.0],
  [11,11,2.6,-2.3,-0.1,0.0],
  [12,0,-2.0,0.0,0.0,0.0],
  [12,1,-0.2,-1.3,0.0,-0.0],
  [12,2,0.3,0.7,-0.0,0.0],
  [12,3,1.2,1.0,-0.0,-0.1],
  [12,4,-1.3,-1.4,-0.0,0.1],
  [12,5,0.6,-0.0,-0.0,-0.0],
  [12,6,0.6,0.6,0.1,-0.0],
  [12,7,0.5,-0.1,-0.0,-0.0],
  [12,8,-0.1,0.8,0.0,0.0],
  [12,9,-0.4,0.1,0.0,-0.0],
  [12,10,-0.2,-1.0,-0.1,-0.0],
  [12,11,-1.3,0.1,-0.0,0.0],
  [12,12,-0.7,0.2,-0.1,-0.1]
];

  var C=[], CD=[], K=[], SN=[], FN=[], FM=[], P=[];
  function zeros(n){ var a=[]; for(var i=0;i<n;i++){ var r=[]; for(var j=0;j<n;j++) r.push(0); a.push(r); } return a; }
  function load(){
    if(C.length) return;
    C=zeros(SIZE); CD=zeros(SIZE); K=zeros(SIZE); SN=new Array(SIZE*SIZE); FN=new Array(SIZE); FM=new Array(SIZE);
    for(var i=0;i<SIZE*SIZE;i++) SN[i]=0;
    C[0][0]=0; CD[0][0]=0;
    for(var q=0;q<COF.length;q++){
      var n=COF[q][0], m=COF[q][1], g=COF[q][2], h=COF[q][3], dg=COF[q][4], dh=COF[q][5];
      if(m>MAXORD) break;
      if(m<=n){ C[m][n]=g; CD[m][n]=dg; if(m!==0){ C[n][m-1]=h; CD[n][m-1]=dh; } }
    }
    SN[0]=1.0; FM[0]=0.0;
    for(var nn=1; nn<=MAXORD; nn++){
      SN[nn]=SN[nn-1]*(2*nn-1)/nn;
      var j=2, mm=0, D1=1, D2=(nn-mm+D1)/D1;
      while(D2>0){
        K[mm][nn]=((nn-1)*(nn-1)-mm*mm)/((2*nn-1)*(2*nn-3));
        if(mm>0){
          var flnmj=(nn-mm+1)*j/(nn+mm);
          SN[nn+mm*SIZE]=SN[nn+(mm-1)*SIZE]*Math.sqrt(flnmj);
          j=1;
          C[nn][mm-1]=SN[nn+mm*SIZE]*C[nn][mm-1];
          CD[nn][mm-1]=SN[nn+mm*SIZE]*CD[nn][mm-1];
        }
        C[mm][nn]=SN[nn+mm*SIZE]*C[mm][nn];
        CD[mm][nn]=SN[nn+mm*SIZE]*CD[mm][nn];
        D2-=1; mm+=D1;
      }
      FN[nn]=nn+1; FM[nn]=nn;
    }
    K[1][1]=0.0;
    P=SN;
  }

  /* الانحراف المغناطيسي بالدرجات (شرق موجب) عند lat/lon (درجات)، ارتفاع بالكيلومتر، سنة عشرية */
  function declination(glat, glon, altKm, year){
    load();
    altKm = altKm||0;
    var time = year||(new Date().getFullYear()+ (new Date().getMonth())/12);
    var dt = time-EPOCH;
    var rlon=glon*Math.PI/180, rlat=glat*Math.PI/180;
    var srlon=Math.sin(rlon), crlon=Math.cos(rlon), srlat=Math.sin(rlat), crlat=Math.cos(rlat);
    var srlat2=srlat*srlat, crlat2=crlat*crlat;
    var sp=new Array(SIZE), cp=new Array(SIZE), pp=new Array(SIZE), dp=zeros(SIZE), tc=zeros(SIZE);
    for(var i=0;i<SIZE;i++){ sp[i]=0; cp[i]=0; pp[i]=0; }
    sp[0]=0; cp[0]=1; pp[0]=1;
    sp[1]=srlon; cp[1]=crlon;
    var a=6378.137, b=6356.7523142, re=6371.2;
    var a2=a*a, b2=b*b, c2=a2-b2, a4=a2*a2, b4=b2*b2, c4=a4-b4;
    var q=Math.sqrt(a2-c2*srlat2);
    var q1=altKm*q;
    var q2=((q1+a2)/(q1+b2))*((q1+a2)/(q1+b2));
    var ct=srlat/Math.sqrt(q2*crlat2+srlat2);
    var st=Math.sqrt(1.0-ct*ct);
    var r2=(altKm*altKm)+2.0*q1+(a4-c4*srlat2)/(q*q);
    var r=Math.sqrt(r2);
    var d=Math.sqrt(a2*crlat2+b2*srlat2);
    var ca=(altKm+d)/r, sa=c2*crlat*srlat/(r*d);
    for(var m2=2;m2<=MAXORD;m2++){ sp[m2]=sp[1]*cp[m2-1]+cp[1]*sp[m2-1]; cp[m2]=cp[1]*cp[m2-1]-sp[1]*sp[m2-1]; }
    var aor=re/r, ar=aor*aor, br=0, bt=0, bp=0, bpp=0;
    for(var n=1;n<=MAXORD;n++){
      ar=ar*aor;
      var m=0, D3=1, D4=(n+m+D3)/D3;
      while(D4>0){
        if(n===m){
          P[n+m*SIZE]=st*P[n-1+(m-1)*SIZE];
          dp[m][n]=st*dp[m-1][n-1]+ct*P[n-1+(m-1)*SIZE];
        } else if(n===1 && m===0){
          P[n+m*SIZE]=ct*P[n-1+m*SIZE];
          dp[m][n]=ct*dp[m][n-1]-st*P[n-1+m*SIZE];
        } else if(n>1 && n!==m){
          if(m>n-2){ P[n-2+m*SIZE]=0.0; dp[m][n-2]=0.0; }
          P[n+m*SIZE]=ct*P[n-1+m*SIZE]-K[m][n]*P[n-2+m*SIZE];
          dp[m][n]=ct*dp[m][n-1]-st*P[n-1+m*SIZE]-K[m][n]*dp[m][n-2];
        }
        tc[m][n]=C[m][n]+dt*CD[m][n];
        if(m!==0) tc[n][m-1]=C[n][m-1]+dt*CD[n][m-1];
        var par=ar*P[n+m*SIZE], temp1, temp2;
        if(m===0){ temp1=tc[m][n]*cp[m]; temp2=tc[m][n]*sp[m]; }
        else { temp1=tc[m][n]*cp[m]+tc[n][m-1]*sp[m]; temp2=tc[m][n]*sp[m]-tc[n][m-1]*cp[m]; }
        bt=bt-ar*temp1*dp[m][n];
        bp+=FM[m]*temp2*par;
        br+=FN[n]*temp1*par;
        if(st===0.0 && m===1){
          if(n===1) pp[n]=pp[n-1]; else pp[n]=ct*pp[n-1]-K[m][n]*pp[n-2];
          var parp=ar*pp[n];
          bpp+=FM[m]*temp2*parp;
        }
        D4-=1; m+=D3;
      }
    }
    if(st===0.0) bp=bpp; else bp/=st;
    var bx=-bt*ca-br*sa, by=bp;
    var dec=Math.atan2(by,bx)*180/Math.PI;
    return dec;
  }

  window.WMM={declination:declination, epoch:EPOCH, model:'WMM-2025'};
})();
