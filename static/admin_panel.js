function loadIframe(url) {
  document.getElementById('adminIframe').src = url;
}

document.querySelectorAll(".clickable-row").forEach(row => {
  row.addEventListener("click", () => {
    window.location = row.dataset.href;
  });
});

const issueSearch = document.getElementById("issueSearch");
if (issueSearch) {
  issueSearch.addEventListener("keyup", function() {
    let filter = this.value.toLowerCase();
    let items = document.querySelectorAll("#issuesList a");
    items.forEach(function(item) {
      let text = item.textContent.toLowerCase();
      item.style.display = text.includes(filter) ? "" : "none";
    });
  });
}

const authorSearch = document.getElementById("authorSearch");
if (authorSearch) {
  authorSearch.addEventListener("input", function () {
    const query = this.value.toLowerCase();
    document.querySelectorAll("#authorsList li").forEach(li => {
      li.style.display = li.textContent.toLowerCase().includes(query) ? "" : "none";
    });
  });
}
