// 種別
const shubetsu = document.getElementsByName("shubetsu");
// 種別が変更されたとき
shubetsu.forEach((element) => {
  element.addEventListener("change", (e) => {
    const selected = e.target.value;
    if (selected === "1") {
      // 個人が選ばれた時、会社名をクリアして非表示にする
      const kaishameiElement = document.getElementById("kaishamei");
      kaishameiElement.value = "";
      kaishameiElement.disabled = true;
      document.querySelector("p.kaishamei").style.display = "none";
    } else {
      // 法人が選ばれた時、会社名を表示する
      const kaishameiElement = document.getElementById("kaishamei");
      kaishameiElement.disabled = false;
      document.querySelector("p.kaishamei").style.display = "";
    }
  });
});
