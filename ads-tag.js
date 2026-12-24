/* Google広告の計測設定（全ページ共通）
   下の "" の中に、Google広告で発行された「send_to」の値を貼り付けてください。
   例： var SEND_TO = "AW-1234567890/AbCdEfGhIjKlMnOp";
   空欄のあいだは何も送信しません。書き換えるのはこの1か所だけです。 */
var SEND_TO = "AW-18654633212/3hWhCL_v9tMdEPy5nL9F";

(function(){
  if (!/^AW-\d+\/[\w-]+$/.test(SEND_TO)) return;

  // Googleタグの読み込み
  var id = SEND_TO.split("/")[0];
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", id);

  // 「無料相談」ボタン（class="js-cta"）のクリックを成果として送信
  document.addEventListener("click", function(e){
    if (e.target.closest && e.target.closest(".js-cta")) {
      gtag("event", "conversion", { send_to: SEND_TO });
    }
  });
})();
