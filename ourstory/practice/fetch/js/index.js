"use strict";

(function () {
  const postcode = document.getElementById("postcode");
  const error = document.getElementById("error");
  const submit = document.getElementById("submit");
  const result = document.getElementById("result");

  const toHalfWidth = (value) => {
    return value.replace(/[Ａ-Ｚａ-ｚ０-９]/g, (s) =>
      String.fromCharCode(s.charCodeAt(0) - 0xfee0),
    );
  };
  function hasNonDigit(value) {
    return /[^0-9]/.test(value);
  }
  submit.addEventListener(
    "click",
    function () {
      const pc = toHalfWidth(postcode.value);
      if (hasNonDigit(pc)) {
        error.textContent = "郵便番号は数字で入力してください。";
        result.value = "";
        return;
      } else if (pc.length !== 7) {
        error.textContent = "郵便番号は7桁で入力してください。";
        result.value = "";
        return;
      } else {
        error.textContent = "";
      }

      let params = new URLSearchParams();
      params.set("postcode", pc);
      fetch(`php/fetch_query.php?${params.toString()}`)
        .then((res) => res.text())
        .then((text) => (result.value = text));
    },
    false,
  );
}).call(this);
