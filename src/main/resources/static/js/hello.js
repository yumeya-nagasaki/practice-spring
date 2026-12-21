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

// 追加ボタンが押された時
document.getElementById("addRow").addEventListener("click", (e) => {
  const tableElement = document.getElementById("hinmokuTable");

  // テーブルの末尾に行を挿入
  const newRow = tableElement.insertRow(-1);

  // テーブルのセルに品名を追加
  newRow.insertCell(0).appendChild(createTextElement("hinmei"));

  // テーブルのセルに単価を追加
  newRow.insertCell(1).appendChild(createTextElement("tanka"));

  // テーブルのセルに数量を追加
  newRow.insertCell(2).appendChild(createTextElement("suuryo"));

  // テーブルのセルに小計を追加
  const cellShoukei = newRow.insertCell(3);
  const spanShoukei = document.createElement("span");
  spanShoukei.className = "shoukei";
  spanShoukei.innerText = "0";
  cellShoukei.appendChild(spanShoukei);
});

function createTextElement(name) {
  const element = document.createElement("input");
  element.type = "text";
  element.name = name;
  return element;
}
