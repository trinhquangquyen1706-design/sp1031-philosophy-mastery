import { useEffect, useRef, useState } from "react";
import { Scene } from "./Scenes";
import { lessons as L, fold, type State } from "./data";
import { exam } from "./exam";
import bank from "./practice-bank.json";
import "./studio.css";
const models = [
  [
    "Lượng – chất",
    "luong-chat",
    "Chuyển pha của nước",
    "Cách thức phát triển",
    "Khi sôi, nhiệt lượng vẫn tăng. Vì sao nhiệt độ gần như giữ nguyên?",
    "Năng lượng dùng cho chuyển pha. Điểm nút mở đầu biến đổi, bước nhảy có thể kéo dài. Hơi nước có tính nén khác nước lỏng.",
  ],
  [
    "Mâu thuẫn",
    "mau-thuan",
    "Nhanh hay ổn định?",
    "Nguồn gốc phát triển",
    "Nếu chỉ tăng tốc phát hành phần mềm thì điều gì xảy ra?",
    "Hai yêu cầu trong cùng quy trình vừa cần nhau vừa hạn chế nhau. Lỗi gây làm lại. Tự động hóa kiểm thử có thể thay đổi quan hệ này. Không suy ra mọi mâu thuẫn đều giải bằng chia đôi nguồn lực.",
  ],
  [
    "Phủ định biện chứng",
    "phu-dinh",
    "Vòng đời cây lúa",
    "Kế thừa có chọn lọc",
    "Hạt nảy mầm và hạt bị nghiền khác nhau thế nào?",
    "Hạt nảy mầm mất hình thức cũ nhưng duy trì khả năng phát triển của cơ thể. Nghiền nát chấm dứt chu kỳ sinh trưởng đang xét.",
  ],
  [
    "Phủ định của phủ định",
    "phu-dinh",
    "Đường xoáy ốc",
    "Khuynh hướng phát triển",
    "Vì sao chọn xoáy ốc thay cho đường tròn?",
    "Vòng sau gợi lại nét cũ trên cơ sở mới. Đây là hình ảnh khái quát, không quy định đúng hai lần phủ định hay tiến bộ đều đặn.",
  ],
  [
    "Nhà máy",
    "quan-he-san-xuat",
    "Một dây chuyền, ba kịch bản",
    "Công cụ · Người lao động · Quan hệ sản xuất",
    "Máy mới đã đủ để nâng năng suất chưa?",
    "Kỹ năng ảnh hưởng khả năng dùng máy. Quan hệ sở hữu, quản lý và phân phối tác động lại qua quyền quyết định, phối hợp và động lực. Hãy đo thời gian dừng máy, thu nhập và số lỗi để kiểm nghiệm.",
  ],
  [
    "Não bộ",
    "quan-he-vat-chat",
    "Từ sự vật đến hành động",
    "Khách thể → Phản ánh → Thực tiễn",
    "Vì sao suy nghĩ chưa làm đổi trực tiếp sự vật?",
    "Ý thức định hướng hành động thông qua thực tiễn. Bộ não và khách thể là tiền đề tự nhiên, lao động và ngôn ngữ là nguồn gốc xã hội. Các nút chỉ là ký hiệu, không phải giải phẫu.",
  ],
  [
    "Thành phố",
    "co-so-ha-tang",
    "Kinh tế và thiết chế",
    "Quan hệ kinh tế ↔ Luật và thiết chế",
    "Các tòa nhà có phải cơ sở hạ tầng theo nghĩa triết học?",
    "Cơ sở hạ tầng là toàn bộ quan hệ sản xuất. Công trình chỉ gợi bối cảnh. Quan hệ sở hữu đặt ra nhu cầu điều chỉnh luật, luật tác động lại bằng cơ chế bảo vệ quyền.",
  ],
  [
    "Nhận thức",
    "thuc-tien",
    "Đo, dự đoán, thử lại",
    "Cảm tính → Lý tính → Thực tiễn",
    "Ba lần đo tăng dần có đủ khẳng định quy luật?",
    "Đường đỏ là giả thuyết. Đo độc lập có thể buộc ta sửa mô hình. Kết quả phù hợp một lần cũng chưa chứng minh đúng trong mọi điều kiện.",
  ],
  [
    "Riêng – chung",
    "cai-rieng",
    "Ba chiếc điện thoại",
    "Đối tượng và thuộc tính",
    "Chiếc máy ở giữa có phải cái chung?",
    "Mỗi máy là cái riêng. Màn hình cảm ứng là thuộc tính chung trong ví dụ. Mã định danh duy nhất là cái đơn nhất.",
  ],
  [
    "Nhân – quả",
    "nguyen-nhan",
    "Chuỗi domino",
    "Tác động và điều kiện",
    "Tại sao quân đầu đổ mà chuỗi có thể dừng?",
    "Va chạm sinh ra chuyển động của quân kế tiếp. Khoảng cách là điều kiện để tác động truyền đi.",
  ],
  [
    "Tất nhiên – ngẫu nhiên",
    "nguyen-nhan",
    "Cùng giống, khác nhịp",
    "Xu hướng và biến thiên",
    "Tốc độ mọc khác nhau có bác bỏ nhu cầu về nước?",
    "Trong điều kiện thích hợp, quá trình sinh trưởng tuân theo quy luật sinh học. Thời điểm cụ thể chịu ảnh hưởng nhiều yếu tố phụ. Ngẫu nhiên không đồng nghĩa vô nguyên nhân.",
  ],
  [
    "Nội dung – hình thức",
    "noi-dung",
    "Bốn ý, ba cách trình bày",
    "Bài đọc · Thẻ · Dòng thời gian",
    "Đổi bố cục có làm đổi cả bốn ý?",
    "Mỗi màu giữ một ý. Hình thức tổ chức có thể hỗ trợ hoặc cản trở việc nắm nội dung. Thử chọn bố cục để so sánh và để kể theo thời gian.",
  ],
  [
    "Bản chất – hiện tượng",
    "noi-dung",
    "Nhìn qua vỏ máy",
    "Biểu hiện và cơ chế",
    "Nhìn thấy bánh răng đã đủ hiểu bản chất chưa?",
    "Tháo vỏ chỉ cho thêm hiện tượng. Cần giải thích quan hệ ăn khớp khiến hai bánh quay ngược chiều và kiểm nghiệm khi thay một bánh.",
  ],
  [
    "Khả năng – hiện thực",
    "noi-dung",
    "Dựng một mái che",
    "Bản vẽ → Vật liệu → Thi công",
    "Có bản vẽ khả thi thì đã có mái che chưa?",
    "Khả năng có căn cứ hiện thực. Phải có vật liệu, nhân công, tổ chức và hoạt động thi công mới có thể biến khả năng thành hiện thực.",
  ],
];
const extras = ["Mạng tri thức", "Lịch sử", "Ghi nhớ hình ảnh", "60 giây"];
const topics = [...models.map((m) => m[0]), ...extras];
const links = (id: string) => (
  <a href={"#lesson/" + id}>{L.find((l) => l.id === id)?.title} ↗</a>
);
type Props = { s: State; save: (s: State) => void; arg?: string };
function useClock(seconds: number, initial = 0) {
  const [t, T] = useState(initial),
    [run, R] = useState(false),
    [speed, S] = useState(1);
  useEffect(() => {
    if (!run) return;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now(),
        step = ((now - last) * speed) / seconds / 1000;
      last = now;
      T((v) => Math.min(1, v + step));
    }, 50);
    return () => clearInterval(timer);
  }, [run, speed, seconds]);
  useEffect(() => {
    if (t >= 1) R(false);
  }, [t]);
  return {
    t,
    T,
    R,
    controls: (
      <div className="deck">
        <button
          onClick={() => {
            if (t >= 1) T(0);
            R(!run);
          }}
        >
          {run ? "Tạm dừng" : t >= 1 ? "Phát lại" : "▶ Phát"}
        </button>
        <button
          onClick={() => {
            T(0);
            R(false);
          }}
        >
          Về đầu
        </button>
        <select
          aria-label="Tốc độ"
          value={speed}
          onChange={(e) => S(+e.target.value)}
        >
          {[0.5, 1, 2].map((x) => (
            <option key={x} value={x}>
              {x}×
            </option>
          ))}
        </select>
        <input
          aria-label="Diễn tiến"
          type="range"
          min="0"
          max="1000"
          value={Math.round(t * 1000)}
          onChange={(e) => {
            R(false);
            T(+e.target.value / 1000);
          }}
        />
      </div>
    ),
  };
}
function Slider({
  title,
  v,
  set,
}: {
  title: string;
  v: number;
  set: (n: number) => void;
}) {
  return (
    <label>
      {title} · {v}
      <input type="range" value={v} onChange={(e) => set(+e.target.value)} />
    </label>
  );
}
function Model({ id }: { id: number }) {
  const { t, T, R, controls } = useClock(12, 0.42);
  const [a, A] = useState(
      [50, 65, 0, 0, 85, 0, 65, 35, 0, 20, 65, 0, 100, 70][id],
    ),
    [b, B] = useState(44),
    [c, C] = useState(60),
    [d, D] = useState(50),
    [e, E] = useState(0),
    [yaw, Y] = useState(-18),
    [flat, F] = useState(false);
  const drag = useRef(0),
    m = models[id];
  const boil = [81.3, 100, 120.2][a < 25 ? 0 : a < 75 ? 1 : 2],
    temp =
      t < 0.09
        ? -20 + (20 * t) / 0.09
        : t < 0.25
          ? 0
          : t < 0.55
            ? (boil * (t - 0.25)) / 0.3
            : t < 0.91
              ? boil
              : boil + (t - 0.91) * 220;
  const state =
    t < 0.09
      ? "Băng"
      : t < 0.25
        ? "Đang tan"
        : t < 0.55
          ? "Nước lỏng"
          : t < 0.91
            ? "Đang sôi"
            : "Hơi nước";
  const fit = Math.min(100, (b * 100) / Math.max(a, 1)),
    coord = (c + d) / 2,
    output = Math.round(((a * fit) / 100) * (0.4 + 0.006 * coord));
  const labels = [
    state + " · " + temp.toFixed(1) + " °C",
    "Đỏ · Tốc độ ↔ Xanh · Kiểm thử",
    a > 50 && t > 0.2
      ? "Hạt bị nghiền"
      : t < 0.05
        ? "Hạt"
        : t < 0.65
          ? "Cây đang lớn"
          : "Thế hệ hạt mới",
    "Vòng " + Math.min(3, 1 + Math.floor(t * 3)) + " / 3",
    "Sản lượng giả định · " + output + "/100",
    t < 0.5 ? "Khách thể → Não bộ" : "Dự kiến hành động → Thực tiễn",
    b > 50 ? "Luật thích ứng với quan hệ mới" : "Độ trễ điều chỉnh luật",
    t < 0.32
      ? "Quan sát"
      : t < 0.66
        ? "Lập giả thuyết"
        : "Đo lại · " + (a + 55) + " so với dự đoán 146",
    a > 50 ? "Cùng loại màn hình" : "Ba thiết bị cụ thể",
    a > 68 ? "Khoảng cách vượt tầm chạm" : "Có thể truyền tác động",
    a < 25 ? "Thiếu nước" : "Khác biệt thời điểm nảy mầm",
    a < 33 ? "Bài đọc" : a < 67 ? "Bộ thẻ" : "Dòng thời gian",
    a > 50 ? "Vỏ máy" : "Cơ cấu truyền động",
    a < 40 || t <= 0.25
      ? "Bản thiết kế"
      : a < 70 || t <= 0.55
        ? "Có khung"
        : a < 90 || t <= 0.85
          ? "Có mái"
          : "Hoàn thiện",
  ];
  const toggle = (x: string, y: string) => (
    <button onClick={() => A(a > 50 ? 0 : 100)}>{a > 50 ? x : y}</button>
  );
  return (
    <>
      <h2>{m[2]}</h2>
      <div className="labGrid">
        <div>
          <div
            className="stage"
            onPointerDown={(ev) => {
              drag.current = ev.clientX - yaw;
              ev.currentTarget.setPointerCapture(ev.pointerId);
            }}
            onPointerMove={(ev) => {
              if (ev.currentTarget.hasPointerCapture(ev.pointerId) && !flat)
                Y((ev.clientX - drag.current) % 360);
            }}
          >
            <span>{m[3]}</span>
            <Scene {...{ id, t, yaw, flat, a, b, c, d, e }} />
            <strong>{labels[id]}</strong>
          </div>
          {controls}
          <div className="deck">
            <button onClick={() => F(!flat)}>
              {flat ? "Xem 3D" : "Xem 2D"}
            </button>
            {!flat && (
              <>
                <button onClick={() => Y(yaw - 30)}>↶ 30°</button>
                <button onClick={() => Y(yaw + 30)}>↷ 30°</button>
                <small>Kéo ngang để xoay</small>
              </>
            )}
          </div>
        </div>
        <div className="settings">
          <b>Quan sát và thử nghiệm</b>
          {id === 0 && (
            <>
              <label>
                Áp suất (atm)
                <select value={a} onChange={(ev) => A(+ev.target.value)}>
                  <option value="0">0,5</option>
                  <option value="50">1</option>
                  <option value="100">2</option>
                </select>
              </label>
              <svg viewBox="0 0 300 154">
                <path d="M34 6V127H292" stroke="currentColor" fill="none" />
                <path
                  d={`M34 124 L56 108 H94 L166 ${108 - boil * 0.73} H252 L274 ${92 - boil * 0.73}`}
                  stroke="#d18c37"
                  fill="none"
                  strokeWidth="3"
                />
                <circle
                  cx={34 + t * 240}
                  cy={108 - temp * 0.73}
                  r="5"
                  fill="#cc5039"
                />
                <text x="1" y="14">
                  °C
                </text>
                <text x="8" y="108">
                  0
                </text>
                <text x="40" y="46">
                  Sôi ≈ {boil}°
                </text>
                <text x="86" y="149">
                  Nhiệt lượng →
                </text>
              </svg>
              <small>
                Kéo thanh diễn tiến để cấp nhiệt. Các đoạn nằm ngang là chuyển
                pha. Trục nhiệt lượng và chuyển động hạt chỉ minh họa, lấy gần
                đúng điểm tan 0 °C.
              </small>
            </>
          )}
          {id === 1 && (
            <>
              <Slider title="Nguồn lực cho tốc độ" v={a} set={A} />
              Kiểm thử còn {100 - a}%. Cột vàng gợi khả năng đáp ứng đồng thời
              hai yêu cầu với nguồn lực cố định.
            </>
          )}
          {id === 2 && toggle("Cho nảy mầm", "Nghiền hạt")}
          {id === 3 && (
            <>
              <button onClick={() => T(0.33)}>Vòng đầu</button>
              <button onClick={() => T(0.665)}>Vòng kế</button>
              <a href="#studio/2">So với vòng đời cây lúa</a>
            </>
          )}
          {id === 4 && (
            <>
              {["Thiếu kỹ năng", "Quản lý lệch", "Phối hợp tốt"].map((v, i) => (
                <button
                  key={v}
                  onClick={() => {
                    A(90);
                    B(i ? 90 : 30);
                    C(i === 1 ? 20 : 85);
                    D(i === 1 ? 25 : 90);
                  }}
                >
                  {v}
                </button>
              ))}
              <Slider title="Công nghệ" v={a} set={A} />
              <Slider title="Kỹ năng" v={b} set={B} />
              <Slider title="Tổ chức" v={c} set={C} />
              <Slider title="Phân phối" v={d} set={D} />
              <label>
                Quyền quyết định đầu tư
                <select value={e} onChange={(ev) => E(+ev.target.value)}>
                  <option value={0}>Chủ sở hữu</option>
                  <option value={1}>Tập thể đồng sở hữu</option>
                </select>
              </label>
              {e
                ? "Ai biểu quyết việc mua máy?"
                : "Ai kiểm soát việc dùng lợi nhuận?"}
              <p>
                Phối hợp {Math.round(coord)} · Chờ {100 - output}
              </p>
              <small>
                Giả định minh họa trên thang 100, không dự báo thực tế. Sản
                lượng = mức thấp hơn giữa kỹ năng và công nghệ × (0,4 + 0,006 ×
                trung bình tổ chức và phân phối). Quyền sở hữu để thảo luận
                riêng.
              </small>
            </>
          )}
          {id === 5 && (
            <>
              <button onClick={() => T(0.25)}>Quan sát</button>
              <button onClick={() => T(0.9)}>Hành động</button>Khối vàng là vật
              thể. Chấm đỏ gợi tín hiệu, đường xanh gợi tác động qua công cụ.
            </>
          )}
          {id === 6 && (
            <>
              <Slider title="Quy mô sản xuất" v={a} set={A} />
              <Slider title="Mức thích ứng của luật" v={b} set={B} />
              Giả sử nhiều xưởng chuyển sang đồng sở hữu. Nếu luật vẫn chỉ công
              nhận một chủ thì việc ký hợp đồng gặp trở ngại gì?
            </>
          )}
          {id === 7 && (
            <>
              <Slider title="Thay đổi điều kiện đo" v={a} set={A} />
              <button onClick={() => T(1)}>Kiểm nghiệm</button>Ba cột xanh lam
              là số đo ban đầu. So cột xanh lá với đường dự đoán đỏ.
            </>
          )}
          {id === 8 && toggle("Xem từng máy", "Làm nổi cái chung")}
          {id === 9 && <Slider title="Khoảng cách" v={a} set={A} />}
          {id === 10 && (
            <>
              <Slider title="Độ ẩm tương đối của đất" v={a} set={A} />
              <button onClick={() => E(e + 1)}>Đổi lô hạt</button>
            </>
          )}
          {id === 11 && <Slider title="Thay bố cục" v={a} set={A} />}
          {id === 12 && toggle("Đậy vỏ", "Nhìn xuyên vỏ")}
          {id === 13 && (
            <>
              <Slider title="Mức đáp ứng nguồn lực" v={a} set={A} />
              <button
                onClick={() => {
                  R(false);
                  T(1);
                }}
              >
                Xem kết quả thi công
              </button>
            </>
          )}
          <h3>{m[4]}</h3>
          <details>
            <summary>Giải thích</summary>
            <p>{m[5]}</p>
          </details>
          {links(m[1])}
        </div>
      </div>
    </>
  );
}
const cross = [
  ["van-de-co-ban", "quan-he-vat-chat"],
  ["phuong-phap", "nguyen-ly"],
  ["mau-thuan", "quan-he-san-xuat"],
  ["thuc-tien", "san-xuat"],
  ["quan-he-vat-chat", "ton-tai-xa-hoi"],
  ["nguyen-ly", "hinh-thai"],
  ["phu-dinh", "phat-trien-triet-mac"],
];
function Universe({ s }: { s: State }) {
  const [focus, H] = useState(L[0]),
    [angle, A] = useState(0),
    [chapter, C] = useState(0),
    [query, Q] = useState(""),
    [flat, F] = useState(false),
    [hover, V] = useState("");
  const wrong = new Map<string, number>();
  for (const n of s.notes)
    if (!n.ok) wrong.set(n.lesson, (wrong.get(n.lesson) || 0) + 1);
  for (const q of bank) {
    try {
      const x = JSON.parse(
        localStorage.getItem("sp1031.practice.v1." + q.set) || "null",
      );
      if (x?.done && x.answers[q.n] != null && x.answers[q.n] !== q.correct) {
        const k = exam.find((m) => m.n === q.n && m.set === q.set)!.lesson;
        wrong.set(k, (wrong.get(k) || 0) + 1);
      }
    } catch {
      continue;
    }
  }
  const shown = L.filter((l) => !chapter || l.c === chapter),
    active = hover || focus.id;
  const points = shown.map((l) => {
    const group = L.filter((x) => x.c === l.c),
      i = group.indexOf(l),
      u = (i * 2 * Math.PI) / group.length;
    const x =
        (chapter ? 0 : (l.c - 2) * 196) + (chapter ? 182 : 80) * Math.sin(u),
      y = 168 + (chapter ? 122 : 110) * Math.cos(u),
      z = 55 * Math.cos(u * 3);
    const r = flat ? 0 : angle * 0.0174533;
    return {
      l,
      x: 310 + x * Math.cos(r) + z * Math.sin(r),
      y: y + (flat ? 0 : Math.sin(r) * x * 0.1),
      z: z * Math.cos(r) - x * Math.sin(r),
    };
  });
  const matches = shown.filter((l) => fold(l.title).includes(fold(query)));
  const edges = [
    ...cross,
    ...L.flatMap((l, i) =>
      i && l.c === L[i - 1].c ? [[l.id, L[i - 1].id]] : [],
    ),
  ];
  return (
    <>
      <h2>Mạng tri thức · 35 chủ đề</h2>
      <div className="deck">
        <input
          type="search"
          aria-label="Tìm nút"
          placeholder="Tìm nút kiến thức"
          value={query}
          onChange={(ev) => {
            Q(ev.target.value);
            const hit = shown.find((l) =>
              fold(l.title).includes(fold(ev.target.value)),
            );
            if (hit) {
              H(hit);
              A(0);
            }
          }}
        />
        <select
          aria-label="Chương"
          value={chapter}
          onChange={(ev) => {
            const c = +ev.target.value;
            C(c);
            H(L.find((l) => !c || l.c === c)!);
            Q("");
          }}
        >
          {[0, 1, 2, 3].map((x) => (
            <option value={x} key={x}>
              {x ? "Chương " + x : "Cả ba chương"}
            </option>
          ))}
        </select>
        <button onClick={() => F(!flat)}>{flat ? "3D" : "2D"}</button>
      </div>
      <div className="labGrid">
        <div>
          <svg
            viewBox={
              query && matches.length
                ? [
                    (points.find((n) => n.l === focus)?.x ?? 310) - 148,
                    (points.find((n) => n.l === focus)?.y ?? 165) - 80,
                    296,
                    160,
                  ].join(" ")
                : "0 0 620 330"
            }
            className="space"
          >
            {edges.map(([a, b]) => {
              const p = points.find((n) => n.l.id === a),
                q = points.find((n) => n.l.id === b);
              return (
                p &&
                q && (
                  <line
                    key={a + b}
                    x1={p.x}
                    x2={q.x}
                    y1={p.y}
                    y2={q.y}
                    stroke={[a, b].includes(active) ? "#e6aa4d" : "#acc7ba"}
                    strokeWidth={[a, b].includes(active) ? 4 : 1.5}
                  />
                )
              );
            })}
            {points
              .sort((a, b) => a.z - b.z)
              .map(({ l, x, y, z }) => (
                <g
                  key={l.id}
                  role="button"
                  tabIndex={0}
                  aria-label={l.title}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter") H(l);
                  }}
                  onMouseEnter={() => V(l.id)}
                  onMouseLeave={() => V("")}
                  onClick={() => H(l)}
                  onDoubleClick={() => (location.hash = "lesson/" + l.id)}
                  opacity={matches.includes(l) ? 1 : 0.28}
                >
                  <title>{l.title}</title>
                  <circle
                    cx={x}
                    cy={y}
                    r={flat ? 14 : 14 + z * 0.012}
                    stroke={active === l.id ? "#123c31" : "white"}
                    strokeWidth="3"
                    fill={
                      wrong.has(l.id)
                        ? "#ec967c"
                        : s.progress[l.id] === 4
                          ? "#7ecda2"
                          : s.progress[l.id]
                            ? "#f3ce7a"
                            : "#fff"
                    }
                  />
                  <text x={x} y={y + 5} textAnchor="middle" fontSize="13">
                    {L.indexOf(l) + 1}
                  </text>
                </g>
              ))}
          </svg>
          {!flat && (
            <Slider
              title="Góc nhìn"
              v={Math.round(angle / 3.6)}
              set={(x) => A(x * 3.6)}
            />
          )}
          <small>
            Xanh · thành thạo / Vàng · đang học / Đỏ · có câu sai / Trắng · chưa
            học. Đường nối theo thứ tự bài và gợi ý liên chương.
          </small>
        </div>
        <div className="settings">
          <strong>{L.find((l) => l.id === active)?.title}</strong>
          <p>{focus.quick}</p>
          {links(focus.id)}
          <div className="nodeList">
            {matches.map((l) => (
              <button key={l.id} onClick={() => H(l)}>
                {L.indexOf(l) + 1}. {l.title}
              </button>
            ))}
            {!matches.length && "Không có kết quả"}
          </div>
        </div>
      </div>
    </>
  );
}
const events = [
  [
    "VIII–VI TCN",
    "Triết học cổ đại",
    "Khái quát tri thức ở Ấn Độ, Trung Quốc và Hy Lạp.",
    "nguon-goc",
  ],
  [
    "1841–1844",
    "Chuyển biến lập trường",
    "Mác và Ăngghen chuyển sang lập trường duy vật và cộng sản.",
    "phat-trien-triet-mac",
  ],
  [
    "1844–1848",
    "Hình thành nguyên lý",
    "Luận cương về Feuerbach và Hệ tư tưởng Đức làm rõ vai trò thực tiễn và cách tiếp cận lịch sử.",
    "phat-trien-triet-mac",
  ],
  [
    "1848–1895",
    "Bổ sung và phát triển",
    "Phân tích xã hội tư bản và tổng kết phong trào công nhân.",
    "phat-trien-triet-mac",
  ],
  [
    "Cuối XIX – đầu XX",
    "Giai đoạn Lênin",
    "Phát triển chủ nghĩa duy vật trong bối cảnh khoa học tự nhiên có phát hiện mới.",
    "vat-chat",
  ],
];
function Timeline() {
  const [i, I] = useState(1);
  return (
    <>
      <h2>Dòng thời gian chọn lọc</h2>
      <div className="deck">
        {events.map(([v], j) => (
          <button aria-pressed={i === j} key={v} onClick={() => I(j)}>
            {v}
          </button>
        ))}
      </div>
      <input
        aria-label="Mốc lịch sử"
        type="range"
        min="0"
        max="4"
        value={i}
        onChange={(ev) => I(+ev.target.value)}
      />
      <div className="settings">
        <h2>{events[i][1]}</h2>
        {events[i][2]}
        {links(events[i][3])}
      </div>
    </>
  );
}
const tasks = [
  [
    ["Nguồn gốc", "Mâu thuẫn"],
    ["Cách thức", "Lượng – chất"],
    ["Khuynh hướng", "Phủ định của phủ định"],
  ],
  [
    ["Khoảng chất còn ổn định", "Độ"],
    ["Giới hạn chuyển hóa", "Điểm nút"],
    ["Quá trình đổi chất", "Bước nhảy"],
  ],
  [
    ["1 · Tiếp xúc trực tiếp", "Trực quan sinh động"],
    ["2 · Khái quát", "Tư duy trừu tượng"],
    ["3 · Kiểm nghiệm", "Trở về thực tiễn"],
  ],
  [
    ["Lực lượng sản xuất", "Người lao động và máy móc"],
    ["Quan hệ sản xuất", "Sở hữu, quản lý, phân phối"],
  ],
  [
    ["Cái riêng", "Cái chung"],
    ["Nguyên nhân", "Kết quả"],
    ["Tất nhiên", "Ngẫu nhiên"],
    ["Nội dung", "Hình thức"],
    ["Bản chất", "Hiện tượng"],
    ["Khả năng", "Hiện thực"],
  ],
];
function Pair({ i }: { i: number }) {
  const pairs = tasks[i],
    [pick, P] = useState(""),
    [done, D] = useState<string[]>([]),
    [msg, M] = useState(""),
    [hide, H] = useState(false),
    [seconds, S] = useState(20);
  useEffect(() => {
    if (i !== 5 || hide) return;
    const timer = setInterval(() => S((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(timer);
  }, [hide, i]);
  const list = pairs || tasks[0];
  function place(target: string, value: string) {
    if (!value) return;
    if (target === value) {
      D((v) => [...new Set([...v, value])]);
      P("");
      M("Đúng!");
    } else M("Chưa khớp. Thử lại nhé.");
  }
  const show = i === 5 && !hide && seconds > 0;
  return (
    <>
      <p>
        {show
          ? "Ghi nhớ trong " + seconds + " giây"
          : "Kéo hoặc chọn một thẻ rồi chạm vào ô tương ứng."}
      </p>
      {show ? (
        <button onClick={() => H(true)}>Ẩn ngay</button>
      ) : (
        <div className="deck">
          {list
            .map((r) => r[1])
            .sort()
            .map((v) => (
              <button
                key={v}
                draggable
                disabled={done.includes(v)}
                aria-pressed={pick === v}
                onDragStart={(ev) => ev.dataTransfer.setData("text/plain", v)}
                onClick={() => P(v)}
              >
                {v}
              </button>
            ))}
        </div>
      )}
      <div className="slots">
        {list.map(([x, y]) => (
          <button
            key={x}
            disabled={show || done.includes(y)}
            onDragOver={(ev) => ev.preventDefault()}
            onDrop={(ev) => {
              ev.preventDefault();
              place(y, ev.dataTransfer.getData("text/plain"));
            }}
            onClick={() => place(y, pick)}
          >
            {x} → {show || done.includes(y) ? y : "…"}
          </button>
        ))}
      </div>
      <p role="status">
        {msg} {done.length}/{list.length}
      </p>
      <button
        onClick={() => {
          D([]);
          M("");
          P("");
          S(20);
          H(false);
        }}
      >
        Làm lại
      </button>
    </>
  );
}
function Memory({ s, save }: Props) {
  const [mode, M] = useState(0),
    [i, I] = useState(0),
    [answer, A] = useState(-1);
  const ids = [0, 3, 1, 4, 9, 12, 2, 13, 5, 10, 6, 8, 7, 11],
    id = ids[i],
    m = models[id];
  return (
    <>
      <h2>Ghi nhớ bằng hình ảnh</h2>
      <select
        aria-label="Trò chơi"
        value={mode}
        onChange={(ev) => M(+ev.target.value)}
      >
        {[
          "Đoán hình",
          "Ba quy luật",
          "Độ và điểm nút",
          "Sắp xếp nhận thức",
          "Phân loại sản xuất",
          "Sáu cặp phạm trù",
          "Sơ đồ trống · 20 giây",
        ].map((v, j) => (
          <option key={v} value={j}>
            {v}
          </option>
        ))}
      </select>
      {mode ? (
        <Pair key={mode} i={mode - 1} />
      ) : (
        <>
          <div className="stage">
            <Scene
              id={id}
              t={0.84}
              yaw={-18}
              flat={false}
              a={id === 13 ? 100 : 45}
              b={60}
              c={60}
              d={60}
              e={0}
            />
          </div>
          <div className="deck">
            {[id, (id + 1) % 14, (id + 3) % 14]
              .sort((x, y) => x - y)
              .map((n) => (
                <button
                  key={n}
                  disabled={answer >= 0}
                  onClick={() => {
                    A(n);
                    save({
                      ...s,
                      due: {
                        ...s.due,
                        [m[1]]: Date.now() + (n === id ? 86400000 : 60000),
                      },
                    });
                  }}
                >
                  {models[n][0]}
                </button>
              ))}
          </div>
          {answer >= 0 && (
            <p>
              {answer === id
                ? "Đúng · Ôn sau 1 ngày"
                : "Ôn sau 1 phút · " + m[0]}{" "}
              — {m[5]}{" "}
              <button
                onClick={() => {
                  I((i + 1) % ids.length);
                  A(-1);
                }}
              >
                Hình tiếp
              </button>
            </p>
          )}
        </>
      )}
    </>
  );
}
const paths: Record<string, string[]> = {
  "nguon-goc": [
    "Tri thức tích lũy",
    "Tư duy khái quát",
    "Điều kiện xã hội",
    "Hệ thống lý luận",
  ],
  "khai-niem": ["Tự nhiên", "Xã hội", "Tư duy", "Quy luật chung nhất"],
  "the-gioi-quan": ["Tri thức", "Niềm tin", "Lý tưởng", "Định hướng hành động"],
  "van-de-co-ban": [
    "Tư duy và tồn tại",
    "Cái nào có trước?",
    "Có thể nhận thức?",
    "Hai trục phân loại",
  ],
  "phuong-phap": [
    "Cô lập để đo",
    "Đặt lại vào hệ thống",
    "Xét biến đổi",
    "Kết luận có điều kiện",
  ],
  "su-ra-doi": [
    "Nhu cầu thực tiễn",
    "Tiền đề lý luận",
    "Khoa học tự nhiên",
    "Triết học Mác",
  ],
  "chuc-nang": [
    "Thế giới quan",
    "Phương pháp luận",
    "Phương pháp cụ thể",
    "Hoạt động thực tiễn",
  ],
  "phat-trien-triet-mac": [
    "Chuyển lập trường",
    "Xây dựng nguyên lý",
    "Phát triển lý luận",
    "Giai đoạn Lênin",
  ],
  "vat-chat": [
    "Thực tại khách quan",
    "Tác động giác quan",
    "Cảm giác phản ánh",
    "Độc lập với cảm giác",
  ],
  "van-dong": [
    "Vận động tuyệt đối",
    "Ổn định tương đối",
    "Trong quan hệ nào?",
    "Ở thời điểm nào?",
  ],
  "y-thuc": ["Não và thế giới", "Lao động", "Ngôn ngữ", "Phản ánh sáng tạo"],
  "cau-truc-y-thuc": [
    "Các yếu tố",
    "Tri thức · Tình cảm · Ý chí",
    "Theo chiều sâu",
    "Tự ý thức · Tiềm thức · Vô thức",
  ],
  "nguyen-ly": [
    "Liên hệ phổ biến",
    "Quan điểm toàn diện",
    "Phát triển",
    "Xem xét xu hướng",
  ],
  "pham-tru": [
    "Riêng – chung · Nhân – quả",
    "Tất nhiên – ngẫu nhiên",
    "Nội dung – hình thức",
    "Bản chất – hiện tượng",
    "Khả năng – hiện thực",
  ],
  "nhan-thuc": [
    "Cảm giác · Tri giác · Biểu tượng",
    "Khái niệm · Phán đoán · Suy luận",
    "Thực tiễn kiểm nghiệm",
    "Chân lý cụ thể",
  ],
  "san-xuat": [
    "Người lao động",
    "Tư liệu sản xuất",
    "Tác động tự nhiên",
    "Sản phẩm vật chất",
  ],
  "hinh-thai": [
    "Lực lượng sản xuất",
    "Quan hệ sản xuất",
    "Kiến trúc thượng tầng",
    "Chỉnh thể xã hội",
  ],
  "giai-cap": [
    "Địa vị sản xuất",
    "Quan hệ sở hữu",
    "Vai trò tổ chức",
    "Cách hưởng sản phẩm",
  ],
  "dan-toc": [
    "Cộng đồng lịch sử",
    "Nghĩa quốc gia",
    "Nghĩa tộc người",
    "Xét ngữ cảnh",
  ],
  "nha-nuoc": [
    "Mâu thuẫn giai cấp",
    "Không thể điều hòa",
    "Quyền lực công cộng đặc biệt",
    "Chức năng giai cấp và xã hội",
  ],
  "cach-mang": [
    "Lực lượng sản xuất phát triển",
    "Quan hệ sản xuất lỗi thời",
    "Đấu tranh giai cấp",
    "Biến đổi căn bản xã hội",
  ],
  "ton-tai-xa-hoi": [
    "Sinh hoạt vật chất",
    "Đời sống tinh thần",
    "Độc lập tương đối",
    "Tác động trở lại",
  ],
  "hinh-thai-y-thuc": [
    "Cùng một hành vi",
    "Đạo đức · Tốt hay xấu?",
    "Pháp quyền · Hợp pháp?",
    "Khác tiêu chí đánh giá",
  ],
  "con-nguoi": [
    "Tiền đề sinh học",
    "Hoạt động lao động",
    "Các quan hệ xã hội",
    "Cải biến hoàn cảnh",
  ],
  "ca-nhan": [
    "Điều kiện lịch sử",
    "Hoạt động quần chúng",
    "Vai trò lãnh tụ",
    "Kết quả chung",
  ],
};
function Minute({ i }: { i: number }) {
  const { t, controls } = useClock(60),
    l = L[i],
    step = t < 1 / 6 ? 0 : t < 0.5 ? 1 : t < 0.75 ? 2 : t < 55 / 60 ? 3 : 4;
  const id = l.id === "phu-dinh" ? 3 : models.findIndex((m) => m[1] === l.id);
  return (
    <>
      <h2>{l.title}</h2>
      <select
        aria-label="Chủ đề"
        value={i}
        onChange={(ev) => (location.hash = "studio/" + L[+ev.target.value].id)}
      >
        {L.map((x, n) => (
          <option key={x.id} value={n}>
            {x.title}
          </option>
        ))}
      </select>
      <div className="labGrid">
        <div className="stage">
          {id >= 0 ? (
            <Scene
              id={id}
              t={Math.min(1, t * 2)}
              yaw={-18}
              flat={false}
              a={id === 2 ? 0 : 50}
              b={50}
              c={50}
              d={50}
              e={0}
            />
          ) : (
            <div className="steps">
              {(paths[l.id] || [l.title, l.goal, l.quick]).map((v, n) => (
                <div
                  key={v}
                  style={{
                    opacity: n <= step ? 1 : 0.5,
                    background: n === step ? "#9d531d" : undefined,
                  }}
                >
                  {v}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="settings">
          <strong>
            {Math.floor(t * 60)} / 60 giây ·{" "}
            {
              ["Câu hỏi", "Ghi nhớ", "Hiểu sâu", "Liên hệ", "Thử phản biện"][
                step
              ]
            }
          </strong>
          <p>{[l.goal, l.quick, l.deep, l.scenario, l.fix][step]}</p>
          <details>
            <summary>Đối chiếu</summary>
            {l.answer}
          </details>
          {links(l.id)}
        </div>
      </div>
      {controls}
    </>
  );
}
export default function Studio(props: Props) {
  const { arg, s } = props,
    lesson = L.findIndex((l) => l.id === arg),
    id = lesson >= 0 ? 17 : Number(arg) || 0;
  const panel = useRef<HTMLElement>(null);
  return (
    <section ref={panel} className="studio">
      <small>SP1031 / HỌC BẰNG HÌNH ẢNH</small>
      <h1>Philosophy Lab</h1>
      <div className="deck">
        {[
          "Ba quy luật",
          "Xã hội & nhận thức",
          "Sáu cặp phạm trù",
          "Mạng tri thức",
          "Lịch sử",
          "Ghi nhớ hình ảnh",
          "60 giây",
        ].map((v, i) => (
          <a
            key={v}
            aria-current={
              (id < 4 ? 0 : id < 8 ? 1 : id < 14 ? 2 : id - 11) === i
                ? "page"
                : undefined
            }
            href={"#studio/" + [0, 4, 8, 14, 15, 16, 17][i]}
          >
            {v}
          </a>
        ))}
        <button
          onClick={() =>
            document.fullscreenElement
              ? document.exitFullscreen()
              : panel.current?.requestFullscreen?.()
          }
        >
          ⛶ Toàn màn hình
        </button>
      </div>
      {id < 14 && (
        <div className="deck">
          {topics.map(
            (v, i) =>
              (id < 4
                ? i < 4
                : id < 8
                  ? i >= 4 && i < 8
                  : i >= 8 && i < 14) && (
                <a
                  key={v}
                  aria-current={id === i ? "page" : undefined}
                  href={"#studio/" + i}
                >
                  {v}
                </a>
              ),
          )}
        </div>
      )}
      {id === 14 ? (
        <Universe s={s} />
      ) : id === 15 ? (
        <Timeline />
      ) : id === 16 ? (
        <Memory {...props} />
      ) : id === 17 ? (
        <Minute i={Math.max(0, lesson)} />
      ) : (
        <Model id={models[id] ? id : 0} />
      )}
      <p>
        <small>
          Minh họa định tính do nhóm biên soạn · Xem định nghĩa và trang giáo
          trình trong bài liên quan. Các cảnh chỉ chạy khi bạn nhấn phát.
        </small>
      </p>
    </section>
  );
}
