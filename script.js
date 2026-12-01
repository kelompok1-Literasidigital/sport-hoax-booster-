var Q=[
{t:"Latihan perut ratusan kali sehari akan membakar lemak di perut saja.",a:false,e:"Tubuh tidak membakar lemak di satu area saja. Penurunan lemak terjadi di seluruh tubuh, dipengaruhi pola makan dan aktivitas secara keseluruhan."},
{t:"Tangkapan layar berita transfer pemain tanpa tautan sumber pasti benar.",a:false,e:"Tangkapan layar mudah dimanipulasi. Tanpa tautan atau pengumuman resmi, kabar itu belum bisa dipercaya."},
{t:"Pemanasan sebelum berolahraga membantu mengurangi risiko cedera.",a:true,e:"Pemanasan menyiapkan otot dan sendi, sehingga tubuh lebih siap menerima beban latihan."},
{t:"Minum air saat berolahraga itu berbahaya dan menyebabkan kram.",a:false,e:"Tubuh justru butuh cairan saat berolahraga. Yang perlu dihindari adalah kekurangan cairan, bukan minum air."},
{t:"Klub dan federasi biasanya mengumumkan transfer atau sanksi lewat kanal resmi mereka.",a:true,e:"Informasi resmi biasanya muncul di situs atau akun media sosial terverifikasi milik klub atau federasi."}
];
var i=0,s=0,$=function(x){return document.getElementById(x)};
function show(){
$("meta").textContent="Pernyataan "+(i+1)+" dari "+Q.length;
$("qtext").textContent="\u201C"+Q[i].t+"\u201D";
$("verdict").hidden=true;$("bF").disabled=false;$("bH").disabled=false;
}
function answer(v){
var q=Q[i],ok=(v===q.a);if(ok)s++;
$("bF").disabled=true;$("bH").disabled=true;
var vd=$("verdict");vd.hidden=false;vd.className="verdict "+(ok?"ok":"no");
$("vhead").textContent=(ok?"Keputusan tepat. ":"Keputusan keliru. ")+"Ini ".concat(q.a?"FAKTA.":"HOAKS.");
$("vtext").textContent=q.e;
$("next").textContent=(i===Q.length-1)?"Lihat skor":"Lanjut";
$("next").focus();
}
$("bF").onclick=function(){answer(true)};
$("bH").onclick=function(){answer(false)};
$("next").onclick=function(){
i++;
if(i>=Q.length){
$("play").hidden=true;$("end").hidden=false;
$("score").textContent=s+" / "+Q.length;
$("msg").textContent=s>=4?"Mantap, matamu tajam. Bagikan ilmunya ke teman.":(s>=2?"Lumayan. Ulangi lagi untuk memperkuat kebiasaan mengecek.":"Tidak apa-apa. Baca lagi lima langkah di atas, lalu coba lagi.");
}else show();
};
$("again").onclick=function(){i=0;s=0;$("end").hidden=true;$("play").hidden=false;show()};
show();
