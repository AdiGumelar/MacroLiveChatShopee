let macros = [];

$(document).ready(function () {
  $.getJSON("data/macros.json", function (data) {
    macros = data;
    renderCategories();
    renderMacros(macros);
  });

  $("#searchInput").on("input", filterMacros);
  $("#categoryFilter").on("change", filterMacros);
});

function renderCategories() {
  const categories = [...new Set(macros.map((m) => m.kategori))];

  categories.forEach((cat) => {
    $("#categoryFilter").append($("<option>").val(cat).text(cat));
  });
}

function renderMacros(data) {
  const $list = $("#macroList");
  $list.empty();

  data.forEach((macro) => {
    $list.append(`
      <div class="col-md-6">
        <div class="card h-100">
          <div class="card-body">
            <span class="badge bg-secondary mb-2">${macro.kategori}</span>
            <h6>${macro.judul}</h6>
            <p class="macro-text">${macro.isi}</p>
            <button 
              class="btn btn-sm btn-primary copy-btn" 
              data-text="${macro.isi}">
              Copy
            </button>
          </div>
        </div>
      </div>
    `);
  });

  // event copy (lebih aman dari onclick inline)
  $(".copy-btn").on("click", function () {
    copyText($(this).data("text"), $(this));
  });
}

function copyText(text, button) {
  navigator.clipboard.writeText(text).then(() => {
    const $card = button.closest(".card");

    $card.addClass("copied");

    setTimeout(() => {
      $card.removeClass("copied");
    }, 800);
  });
}

function filterMacros() {
  const keyword = $("#searchInput").val().toLowerCase();
  const category = $("#categoryFilter").val();

  const filtered = macros.filter((m) => {
    const matchText = m.judul.toLowerCase().includes(keyword) || m.isi.toLowerCase().includes(keyword);

    const matchCategory = category === "" || m.kategori === category;

    return matchText && matchCategory;
  });

  renderMacros(filtered);
}
