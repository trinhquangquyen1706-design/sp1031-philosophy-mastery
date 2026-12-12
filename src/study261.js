import "./study261.css";
import additions from "./deep261.json";
import lessons from "./lessons.tsv?raw";
import additional from "./additional.tsv?raw";
import C from "./cases261.json";

(() => {
  const L = [lessons, additional]
    .flatMap((source) => source.trim().split(/\r?\n/))
    .map((row) => {
      const parts = row.split("|");
      return [...parts, ...additions[parts[0]]];
    });

  const d = document.querySelector("#study261"),
    key = "sp1031.hk261.study",
    tabs = [
      "Tranh biện",
      "Kiểm tra",
      "Minh chứng",
      "Tiểu luận",
      "Tra cứu",
      "Báo cáo",
    ],
    links = (i) =>
      '<a href="#lesson/' +
      L[i][0] +
      '">' +
      L[i][3] +
      " · PDF " +
      L[i][2] +
      "</a>";
  let a = {},
    idx = 0,
    t = 0,
    attempt = -1;
  try {
    a = JSON.parse(localStorage.getItem(key) || "{}");
  } catch {}
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(a));
    } catch {
      alert("Chưa lưu được. Hãy xuất hồ sơ trước khi đóng.");
    }
  }
  const esc = (x) =>
    String(x ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const btn = (label, act, n = "", cl = "") =>
    '<button type="button" data-do="' +
    act +
    '" data-n="' +
    n +
    '" class="' +
    cl +
    '">' +
    label +
    "</button>";
  const field = (k, label) =>
    "<label>" +
    label +
    '<textarea rows="3" data-k="' +
    k +
    '">' +
    esc(a[k]) +
    "</textarea></label>";
  const sel = (k, label, arr) =>
    "<label>" +
    label +
    ' <select data-k="' +
    k +
    '">' +
    arr
      .map(
        (v, i) =>
          '<option value="' +
          i +
          '" ' +
          (+a[k] === i ? "selected" : "") +
          ">" +
          v +
          "</option>",
      )
      .join("") +
    "</select></label>";
  const stages = ["Chưa chọn", "Đồng ý", "Đồng ý một phần", "Không đồng ý"];
  const rubric = [
    ["Lý thuyết đúng, đủ, có ví dụ", 2],
    ["Khái quát vấn đề và chọn đúng lý luận", 2],
    ["Đánh giá thực trạng theo lý luận", 1.5],
    ["Giải pháp xuất phát từ phân tích", 1.5],
    ["Thể hiện lập trường xuyên suốt mở đầu, tiểu kết, kết luận", 1],
    ["Tuân thủ quy định tiểu luận", 1],
    ["Phân công, tiến độ, thảo luận dân chủ", 1],
  ];
  const sets = [
      [0, 1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10, 11],
    ],
    pos = [1, 2, 0, 2, 1, 0, 2, 0, 1, 1, 2, 0];
  const score = (j) => sets[j].filter((i) => +a["q" + i] === pos[i]).length;
  function quiz(j) {
    let done = a["done" + j];
    return (
      "<h2>" +
      ["Trước khi học", "Sau khi học"][j] +
      "</h2><p>Chọn cách xử lý có căn cứ nhất. Mỗi câu 1 điểm.</p>" +
      sets[j]
        .map((i, h) => {
          let c = C[i],
            opts = [
              [c[6], c[5]],
              [c[7], c[8]],
              [c[9], c[10]],
            ];
          opts.splice(pos[i], 0, opts.shift());
          return (
            '<section class="case"><strong>' +
            (h + 1) +
            " · " +
            c[1] +
            "</strong><p>" +
            c[2] +
            "</p>" +
            opts
              .map(
                ([v, w], n) =>
                  '<label><input type="radio" name="q' +
                  i +
                  '" data-k="q' +
                  i +
                  '" value="' +
                  n +
                  '" ' +
                  (+a["q" + i] === n ? "checked " : "") +
                  (done ? "disabled" : "") +
                  "> " +
                  v +
                  "</label>" +
                  (done
                    ? "<p>" + (n === pos[i] ? "✓ Đúng. " : "✗ ") + w + "</p>"
                    : ""),
              )
              .join("") +
            (done ? links(c[0]) : "") +
            "</section>"
          );
        })
        .join("") +
      (done
        ? "<b>" + score(j) + "/6</b> " + btn("Xem biểu đồ", "tab", 1)
        : btn("Nộp bài", "submit", j, "on"))
    );
  }
  function body() {
    let c = C[idx],
      k = "case" + idx;
    if (t === 0)
      return (
        "<h2>Phòng tranh biện</h2>" +
        sel(
          "pick",
          "Tình huống giả định",
          C.map((x, i) => i + 1 + " · " + x[1]),
        ) +
        '<div class="case">' +
        c[2] +
        "<h3>“" +
        c[3] +
        "”</h3></div>" +
        sel(k + "p", "Quan điểm ban đầu", stages) +
        field(
          k + "a",
          "Dữ kiện nào ủng hộ lập luận của bạn? Hãy giải thích cơ chế.",
        ) +
        btn("Xem ý kiến đối lập và đối chiếu", "reveal", idx, "on") +
        (a[k + "open"]
          ? "<h3>Góc nhìn khác</h3>" +
            c[4] +
            "<h3>Phân tích tham khảo</h3>" +
            c[5] +
            field(
              k + "b",
              "Sau phản biện, bạn giữ hay đổi quan điểm? Điều kiện nào có thể làm kết luận sai?",
            ) +
            links(c[0]) +
            btn("Tình huống tiếp", "next")
          : "")
      );
    if (t === 1)
      return attempt >= 0
        ? quiz(attempt)
        : "<h2>Trước và sau khi học</h2><p>Hoàn thành bài đầu vào, học và luyện tranh biện khoảng 20–30 phút rồi làm bài thứ hai. Hai bộ tình huống khác nhau, chưa kiểm định độ khó tương đương. Mỗi bài lưu một lần trên hồ sơ này.</p>" +
            sets
              .map(
                (v, j) =>
                  '<div class="case">' +
                  btn(
                    (a["done" + j] ? "Xem lại " : "Làm bài ") +
                      (j ? "sau học" : "trước học"),
                    "quiz",
                    j,
                  ) +
                  (a["done" + j]
                    ? score(j) +
                      "/6 · " +
                      esc(a["done" + j]) +
                      '<progress max="6" value="' +
                      score(j) +
                      '"></progress>'
                    : "Chưa nộp") +
                  "</div>",
              )
              .join("") +
            (a.done0 && a.done1
              ? "<h3>Chênh lệch " +
                (score(1) - score(0)) +
                " điểm trên 6</h3>Chỉ mô tả hai lần làm bài của cá nhân. Không đủ để kết luận nguyên nhân."
              : "") +
            sel("survey", "Mức dễ hiểu", [
              "Chưa chọn",
              "1 · Rất khó",
              "2",
              "3",
              "4",
              "5 · Rất dễ",
            ]) +
            sel("interest", "Hứng thú", [
              "Chưa chọn",
              "1 · Thấp",
              "2",
              "3",
              "4",
              "5 · Cao",
            ]) +
            field("feedback", "Điều bạn còn nhớ và điểm cần cải thiện");
    if (t === 2)
      return (
        "<h2>Hồ sơ học tập</h2><p>Các sản phẩm dưới đây tách riêng khỏi mức tự đánh giá. Người hướng dẫn cần đọc và nhận xét trước khi kết luận đạt chuẩn.</p><h3>L.O.1.1 · Nhận biết</h3>" +
        field("know", "Phân biệt hai mặt của vấn đề cơ bản và tự cho ví dụ.") +
        "<h3>L.O.2.1 · Vận dụng</h3>" +
        sets
          .map((v, j) =>
            a["done" + j]
              ? "<p>Bài " +
                (j ? "sau" : "trước") +
                " học · " +
                score(j) +
                "/6</p>"
              : "",
          )
          .join("") +
        C.map((x, i) =>
          a["case" + i + "b"]?.trim()
            ? "<details><summary>" +
              x[1] +
              "</summary>" +
              esc(a["case" + i + "a"]) +
              " → " +
              esc(a["case" + i + "b"]) +
              "</details>"
            : "",
        ).join("") +
        btn("Viết bài tranh biện", "tab", 0) +
        "<h3>L.O.3.1 · Nhật ký thực hành</h3>" +
        field("plan", "Ngày, điều kiện ban đầu và thay đổi đã thử") +
        field("result", "Kết quả quan sát và bước điều chỉnh") +
        field("review", "Nhận xét của bạn học hoặc giảng viên")
      );
    if (t === 3)
      return (
        "<h2>Tự kiểm tiểu luận HK261</h2><p>Tiểu luận chiếm 30% học phần. Thang 4–3–3 dưới đây áp dụng cho tiểu luận. Đánh dấu khi đã có minh chứng.</p>" +
        rubric
          .map(
            ([v, n], i) =>
              ([0, 2, 4].includes(i)
                ? "<h3>" +
                  {
                    0: "LO1 · Kiến thức",
                    2: "LO2 · Kỹ năng",
                    4: "LO3 · Thái độ",
                  }[i] +
                  "</h3>"
                : "") +
              '<label><input type="checkbox" data-k="r' +
              i +
              '" ' +
              (a["r" + i] ? "checked" : "") +
              "> " +
              v +
              " · " +
              n +
              " đ</label>",
          )
          .join("") +
        '<p>Trọng số các mục đã đánh dấu <b id="total"></b>/10 · Chưa phải điểm chấm.</p>' +
        field(
          "topic",
          "Vấn đề, lý do chọn, mục tiêu, nhiệm vụ, đối tượng và phương pháp",
        ) +
        field(
          "proof",
          "Thực trạng, nguồn số liệu, cơ chế tác động hai chiều và giải pháp",
        ) +
        field(
          "team",
          "Thành viên · Nhiệm vụ · Hạn · Sản phẩm · Ý kiến thống nhất",
        ) +
        "<details><summary>Gợi ý đề tài 02 · Ví dụ tự soạn</summary>Với một xưởng ở Việt Nam, đối chiếu trình độ công cụ và người lao động với quan hệ sở hữu, quản lý và phân phối. Dùng số liệu có nguồn về thời gian dừng máy và thu nhập để kiểm tra nhận định. " +
        links(19) +
        "</details>"
      );
    if (t === 4)
      return (
        '<h2>Tra cứu theo bài</h2><input type="search" id="find261" placeholder="Nhập từ khóa, ví dụ lượng, ý thức…" aria-label="Từ khóa"><div id="results261"></div><h3>Ba mạch kiến thức xuyên chương</h3>' +
        [
          [4, 11, 26],
          [3, 10, 20],
          [6, 16, 19],
        ]
          .map((row) => "<p>" + row.map(links).join(" → ") + "</p>")
          .join("") +
        "<h3>Dòng thời gian</h3>" +
        [
          "Thế kỷ VIII–VI TCN · Những trung tâm triết học cổ đại",
          "1841–1844 · Bước chuyển lập trường của Mác và Ăngghen",
          "1844–1848 · Hình thành các nguyên lý cơ bản",
          "1848–1895 · Bổ sung và phát triển lý luận",
          "Cuối thế kỷ XIX – đầu XX · Giai đoạn Lênin",
        ]
          .map((x, i) => "<p>" + x + " " + links(i ? 28 : 0) + "</p>")
          .join("")
      );
    return (
      "<h2>Giới thiệu và bảo vệ sản phẩm</h2><p>SP1031 giúp sinh viên chuyển từ nhận diện khái niệm sang giải thích một vấn đề kỹ thuật và kiểm nghiệm bằng hành động. Nội dung được tổ chức theo chương, đối chiếu mốc trang, rồi chuyển thành tình huống và bài tự kiểm.</p><h3>Demo trong 3 phút</h3><p>0–45 giây · Nêu khó khăn khi phân biệt công cụ với quan hệ quản lý. Mở bài Hai mặt của phương thức sản xuất.</p><p>45–120 giây · Mở tình huống robot, mời lớp chọn quan điểm, phản biện cách trả lương rồi đề xuất chỉ số kiểm tra.</p><p>120–180 giây · Mở hồ sơ, giải thích giới hạn của tự đánh giá và trình bày kết quả thực tế nếu có.</p>" +
      btn("Mở tình huống robot", "robot") +
      "<h3>Câu hỏi bảo vệ</h3>" +
      [
        "Vì sao tăng điểm chưa chứng minh tăng năng lực?",
        "Căn cứ nào để chọn quy luật và loại trừ cách giải thích khác?",
        "Phần nào do nhóm biên soạn và kiểm chứng thế nào?",
        "Mâu thuẫn giữa tính cô đọng và độ sâu được xử lý ra sao?",
        "Nếu có thêm thời gian, nhóm sẽ kiểm chứng điều gì?",
      ]
        .map((v) => "<p>• " + v + "</p>")
        .join("") +
      field("defense", "Ghi lập luận và minh chứng của nhóm") +
      "<h3>Nguồn và giới hạn</h3><p>Bộ Giáo dục và Đào tạo (2021). Giáo trình Triết học Mác – Lênin (dành cho bậc đại học hệ không chuyên lý luận chính trị). NXB Chính trị quốc gia Sự thật. ISBN 978-604-57-6594-4. Trang theo PDF 223 trang.</p><p>Ôn thi cuối kỳ SP1031 HK261 theo L.O., tr. 2–3 (tài liệu ôn tập). Nhóm học phần Triết học Mác – Lênin, Tiêu chí đánh giá bài tập lớn HK261 và Hướng dẫn đề tài 02. Chưa xác minh đề cương gốc HK261.</p><p>Phân tích và tình huống là diễn giải phục vụ tự học. Thử nghiệm tiếp theo cần người tham gia tự nguyện, mã ẩn danh, đề tương đương và báo cáo cả trường hợp không cải thiện.</p>"
    );
  }
  function total() {
    let e = d.querySelector("#total");
    if (e)
      e.textContent = rubric.reduce(
        (v, r, i) => v + (a["r" + i] ? r[1] : 0),
        0,
      );
  }
  const norm = (v) =>
    v
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replaceAll("đ", "d");
  function find(v) {
    let e = d.querySelector("#results261");
    if (e)
      e.innerHTML =
        L.map((l, i) =>
          norm(l.join(" ")).includes(norm(v))
            ? "<details><summary>" +
              l[3] +
              "</summary>" +
              l[5] +
              "<p>" +
              l[12] +
              "</p>" +
              links(i) +
              "</details>"
            : "",
        ).join("") || "Chưa có bài phù hợp.";
  }
  function render() {
    idx = Number(a.pick || 0);
    d.innerHTML =
      btn("Đóng ×", "close", "", "close") +
      "<small>SP1031 &nbsp; / &nbsp; HK261</small>" +
      tabs.map((v, i) => btn(v, "tab", i, t === i ? "on" : "")).join("") +
      body() +
      "<hr><small>Hồ sơ HK261 lưu riêng trên trình duyệt này. Tệp xuất chứa cả ghi chú cá nhân.</small>" +
      btn("Xuất hồ sơ JSON", "export") +
      btn("Trình chiếu", "full") +
      btn("In", "print");
    if (!d.open) d.showModal();
    total();
    find("");
    d.scrollTop = 0;
  }
  d.oninput = (e) => {
    let el = e.target,
      k = el.dataset.k;
    if (el.id === "find261") find(el.value);
    if (!k) return;
    a[k] = el.type === "checkbox" ? el.checked : el.value;
    save();
    total();
    if (k === "pick") render();
  };
  d.onclick = (e) => {
    if (e.target.closest("a")) {
      d.close();
      return;
    }
    let { do: op, n } = e.target.dataset;
    if (!op) return;
    if (op === "close") return d.close();
    if (op === "full") {
      d.classList.toggle("wide");
      return;
    }
    if (op === "print") return window.print();
    if (op === "export") {
      let x = document.createElement("a");
      x.href = URL.createObjectURL(
        new Blob([JSON.stringify(a, null, 2)], { type: "application/json" }),
      );
      x.download = "Ho-so-SP1031-HK261.json";
      x.click();
      setTimeout(() => URL.revokeObjectURL(x.href), 1000);
      return;
    }
    if (op === "tab") {
      t = +n;
      attempt = -1;
    }
    if (op === "robot") {
      a.pick = 1;
      t = 0;
    }
    if (op === "next") a.pick = (idx + 1) % C.length;
    if (op === "reveal") {
      let k = "case" + idx;
      if (!+a[k + "p"] || !a[k + "a"]?.trim())
        return alert("Hãy chọn quan điểm và viết lập luận trước.");
      a[k + "open"] = true;
    }
    if (op === "quiz") {
      if (+n && !a.done0) return alert("Hãy hoàn thành bài trước học trước.");
      attempt = +n;
    }
    if (op === "submit") {
      if (sets[n].some((i) => a["q" + i] == null))
        return alert("Bạn chưa trả lời đủ 6 câu.");
      a["done" + n] = new Date().toLocaleString("vi-VN");
    }
    save();
    render();
  };
  function attach() {
    let main = document.querySelector("main"),
      h = main?.querySelector("h1");
    if (!main || !h) return;
    let route = location.hash.split("/"),
      lesson = L.find((l) => l[0] === route[1]),
      id = location.hash || "#home";
    let prev = main.querySelector("#panel261");
    if (prev?.dataset.route === id) return;
    prev?.remove();
    let box = document.createElement("section");
    box.className = "hk";
    box.id = "panel261";
    box.dataset.route = id;
    let top = route[0] === "#lesson" && lesson;
    box.innerHTML = top
      ? "<details><summary>Đào sâu lý luận · Ý nghĩa phương pháp luận</summary><p>" +
        lesson[12] +
        "</p><strong>Áp dụng và phản biện</strong><p>" +
        lesson[13] +
        "</p><small>Diễn giải theo giáo trình 2021 · PDF " +
        lesson[2] +
        "</small>" +
        btn("Thử tranh biện", "start", 0) +
        "</details>"
      : "<small>THỰC HÀNH · HK261</small>" +
        tabs.map((v, i) => btn(v, "start", i, i === 0 ? "on" : "")).join("");
    box.onclick = (e) => {
      if (e.target.dataset.do === "start") {
        t = +e.target.dataset.n;
        attempt = -1;
        if (top) {
          let i = C.findIndex((c) => L[c[0]] === lesson);
          if (i >= 0) a.pick = i;
        }
        render();
      }
    };
    if (top) h.parentElement.after(box);
    else if (
      ["#home", "#check", "#lab", "#sources", "#practice"].includes(
        route[0] || "#home",
      )
    )
      main.prepend(box);
  }
  new MutationObserver(attach).observe(document.querySelector("#root"), {
    childList: true,
    subtree: true,
  });
  window.addEventListener("hashchange", () => setTimeout(attach, 60));
  attach();
})();
