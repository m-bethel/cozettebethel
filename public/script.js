// Builds the page from art.js and runs the scroll animation.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// A picture frame. If the image file is missing, it shows the title instead.
function frame(item) {
  const box = el("div", "frame");
  const img = el("img");
  img.alt = item.title;
  img.onerror = () => box.replaceChildren(item.title);
  img.src = item.image;
  box.append(img);
  return box;
}

function mailLink(subject) {
  return "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject);
}

document.querySelectorAll("[data-artist]").forEach(n => n.textContent = SITE.artist);
document.querySelectorAll("[data-mail]").forEach(a => a.href = mailLink(a.dataset.mail));
document.querySelectorAll("[data-show-email]").forEach(a => a.textContent = SITE.email);
document.title = SITE.artist + " | Original art and commissions";

document.getElementById("featured").append(frame(SITE.featured));

SITE.forSale.forEach(item => {
  const card = el("article");
  const info = el("div", "info");
  const left = el("div");
  left.append(el("strong", "", item.title), el("span", "", item.details));
  const right = el("div", "right");
  right.append(el("div", "", item.price));
  if (item.sold) {
    right.append(el("div", "sold", "Sold"));
  } else {
    const ask = el("a", "ask", "Inquire");
    ask.href = mailLink("Inquiry: " + item.title);
    right.append(ask);
  }
  info.append(left, right);
  card.append(frame(item), info);
  document.getElementById("sale").append(card);
});

SITE.pastWork.forEach(item => document.getElementById("gallery").append(frame(item)));

// Fade and slide each picture in as it scrolls into view.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((entry, i) => {
      entry.target.style.setProperty("--delay", i * 0.12 + "s");
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll("#featured .frame, #sale article, #gallery .frame").forEach(n => {
    n.classList.add("reveal");
    observer.observe(n);
  });
}
