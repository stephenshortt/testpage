(function () {
  var MIN = 20000;
  var MAX = 200000;

  var CURRENCIES = {
    EUR: { symbol: "€", locale: "en-IE" },
    GBP: { symbol: "£", locale: "en-GB" },
    USD: { symbol: "$", locale: "en-US" }
  };

  function formatCurrency(n, currency) {
    var meta = CURRENCIES[currency] || CURRENCIES.EUR;
    try {
      return new Intl.NumberFormat(meta.locale, {
        style: "currency",
        currency: currency,
        maximumFractionDigits: 0
      }).format(Math.round(n));
    } catch (e) {
      return meta.symbol + Math.round(n).toLocaleString();
    }
  }

  function animateValue(el, from, to, currency, duration) {
    if (el._bhcFrame) cancelAnimationFrame(el._bhcFrame);
    var startedAt = null;
    function tick(now) {
      if (startedAt === null) startedAt = now;
      var t = Math.min(1, (now - startedAt) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      var value = from + (to - from) * eased;
      el.textContent = formatCurrency(value, currency);
      el._bhcValue = value;
      if (t < 1) {
        el._bhcFrame = requestAnimationFrame(tick);
      }
    }
    el._bhcFrame = requestAnimationFrame(tick);
  }

  function initInstance(root) {
    var input = root.querySelector("[data-bhc-input]");
    var symbol = root.querySelector("[data-bhc-symbol]");
    var select = root.querySelector("[data-bhc-currency]");
    var tierEls = root.querySelectorAll("[data-bhc-tier]");

    var state = { salary: 50000, currency: "EUR" };

    function render() {
      var meta = CURRENCIES[state.currency] || CURRENCIES.EUR;
      if (symbol) symbol.textContent = meta.symbol;
      tierEls.forEach(function (el) {
        var multiple = parseFloat(el.getAttribute("data-bhc-tier"));
        var target = state.salary * multiple;
        var from = typeof el._bhcValue === "number" ? el._bhcValue : target;
        animateValue(el, from, target, state.currency, 450);
      });
    }

    if (input) {
      input.value = state.salary.toLocaleString("en-IE");
      input.addEventListener("input", function () {
        var digits = input.value.replace(/[^\d]/g, "");
        var v = digits === "" ? 0 : parseInt(digits, 10);
        state.salary = Math.max(0, Math.min(MAX, v));
        input.value = state.salary.toLocaleString("en-IE");
        var pos = input.value.length;
        input.setSelectionRange(pos, pos);
        render();
      });
      input.addEventListener("blur", function () {
        state.salary = Math.max(MIN, Math.min(MAX, state.salary));
        input.value = state.salary.toLocaleString("en-IE");
        render();
      });
    }

    if (select) {
      select.addEventListener("change", function () {
        state.currency = select.value;
        render();
      });
    }

    render();
  }

  function init() {
    var roots = document.querySelectorAll("[data-bhc-root]");
    roots.forEach(initInstance);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
