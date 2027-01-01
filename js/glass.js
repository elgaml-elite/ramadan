/* أيقونات زجاجية (Glassmorphism) — أشكال إسلامية بخطوط بيضاء رفيعة */
var GL={
 mosque:'<path d="M6 20v-5.5a6 6 0 0 1 12 0V20"/><path d="M3.5 20h17"/><path d="M12 3.1a2.7 2.7 0 1 0 2.3 4 3.3 3.3 0 1 1-2.3-4z"/><path d="M9 20v-3.6a3 3 0 0 1 6 0V20"/>',
 quran:'<path d="M4 6.6c2.6-1 5.1-.9 8 .6 2.9-1.5 5.4-1.6 8-.6v11c-2.6-1-5.1-.9-8 .6-2.9-1.5-5.4-1.6-8-.6z"/><path d="M12 7.2v11"/><path d="M7.2 21l4.8-3.1L16.8 21"/><path d="M12 9.6a1.4 1.4 0 1 0 1.1 2 1.7 1.7 0 1 1-1.1-2z"/>',
 hand:'<path d="M4.2 15.6c1.8-.6 3.2-.3 4.4.7l2.6 2.1h4.3a2.1 2.1 0 0 0 0-4.2h-3.1"/><path d="M4.2 15.6 3 19.4c1.9.7 3.4.9 4.9.6"/><circle cx="15.6" cy="8.4" r="3.6"/><path d="M15.2 6.2a1.9 1.9 0 1 0 1.6 2.8 2.3 2.3 0 1 1-1.6-2.8z"/>',
 sunrise:'<path d="M3.6 18.4h16.8"/><path d="M7.2 14.2a4.8 4.8 0 0 1 9.6 0"/><path d="M12 4.4v2.2"/><path d="M5.3 8.1l1.6 1.6"/><path d="M18.7 8.1l-1.6 1.6"/><path d="M6.6 20.6h10.8"/>',
 mat:'<path d="M6.4 4.2h11.2v13.1a3 3 0 0 1-3 3H9.4a3 3 0 0 1-3-3z"/><path d="M9.8 10.4a2.2 2.2 0 0 1 4.4 0v3.2"/><path d="M7.6 20.3v1.4M10.4 20.3v1.4M13.6 20.3v1.4M16.4 20.3v1.4"/>',
 kaaba:'<path d="M12 3.2l7.8 3.9v9.8L12 20.8l-7.8-3.9V7.1z"/><path d="M4.2 7.1 12 11l7.8-3.9"/><path d="M12 11v9.8"/><path d="M8.4 9.1v9.9M15.6 9.1v9.9"/>',
 lantern:'<path d="M9.4 3.6h5.2"/><path d="M10.4 3.6v2.2M13.6 3.6v2.2"/><path d="M8.6 5.8h6.8l-1 9.4h-4.8z"/><path d="M12 15.2v3.2"/><path d="M9.8 18.4h4.4"/><path d="M12 8.2a1.2 1.2 0 1 0 1 1.8 1.5 1.5 0 1 1-1-1.8z"/>',
 moon:'<path d="M20.5 14.2a8.5 8.5 0 0 1-10.7-10.7 8.6 8.6 0 1 0 10.7 10.7z"/>',
 pin:'<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
 star:'<path d="M12 3.2l2.1 5.1 5.5.4-4.2 3.6 1.3 5.3-4.7-2.9-4.7 2.9 1.3-5.3-4.2-3.6 5.5-.4z"/>',
 compass:'<circle cx="12" cy="12" r="8.4"/><path d="M15.4 8.6l-2 5.4-5.4 2 2-5.4z"/>'
};
function GIC(name,size,flat){
  var g=GL[name]||(window.IC&&IC[name])||'';
  var s=size||44;
  return '<span class="gic'+(flat?' flat':'')+'" style="--sz:'+s+'px;--fs:'+(s*0.58).toFixed(1)+'px">'+
    '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+g+'</svg></span>';
}
