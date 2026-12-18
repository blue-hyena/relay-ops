export function overview(esc) {
  let xml =
      '<diagram name="System overview" id="system"><mxGraphModel page="1" pageWidth="1200" pageHeight="1490" background="#ffffff" grid="0"><root><mxCell id="0"/><mxCell id="1" parent="0"/>',
    i = 2;
  const navy = "#12293E",
    teal = "#007567",
    red = "#A03828",
    mint = "#DDF5ED",
    gray = "#EDF3F6";
  function box(
    x,
    y,
    w,
    h,
    text,
    bg = "none",
    color = navy,
    size = 18,
    bold = 0,
    style = "",
  ) {
    xml +=
      '<mxCell id="' +
      i++ +
      '" parent="1" vertex="1" value="' +
      esc(text) +
      '" style="rounded=1;arcSize=9;whiteSpace=wrap;strokeColor=none;spacing=10;align=left;fillColor=' +
      bg +
      ";fontColor=" +
      color +
      ";fontSize=" +
      size +
      ";fontStyle=" +
      bold +
      ";" +
      style +
      '"><mxGeometry x="' +
      x +
      '" y="' +
      y +
      '" width="' +
      w +
      '" height="' +
      h +
      '" as="geometry"/></mxCell>';
  }
  function line(x, y, u, v, color, arrow = "block") {
    xml +=
      '<mxCell id="' +
      i++ +
      '" parent="1" edge="1" style="strokeWidth=2;strokeColor=' +
      color +
      ";endArrow=" +
      arrow +
      ';"><mxGeometry relative="1" as="geometry"><mxPoint x="' +
      x +
      '" y="' +
      y +
      '" as="sourcePoint"/><mxPoint x="' +
      u +
      '" y="' +
      v +
      '" as="targetPoint"/></mxGeometry></mxCell>';
  }
  box(
    32,
    28,
    1136,
    90,
    "   RELAY     /     How four workflows feed the weekly review",
    navy,
    "#ffffff",
    29,
    1,
  );
  box(
    32,
    130,
    1136,
    52,
    "Follow each source down to a dot. Read across for the trigger, result and recovery step.",
    gray,
    navy,
    20,
  );
  const xs = [116, 308, 500, 692, 884, 1076];
  const rows = [
    [
      "Calendar sync",
      "On a demo event change",
      "Apps Script sends only the call ID and start time to Supabase. A cancellation clears the time.",
      [0],
      "Sync unavailable",
      "Check the last sync time. Confirm the booking in Calendar before calling.",
    ],
    [
      "Sales intelligence",
      "Every minute while visible",
      "Match the schedule to the CRM note and email goal. A rep checks the brief and marks it ready.",
      [0, 1],
      "Goal missing or call canceled",
      "Block approval. Confirm the source with Sales. Review again if the call moves.",
    ],
    [
      "Client success",
      "On load or coach review",
      "Check session history and time since introduction. A coach reviews a draft or flags the account.",
      [2],
      "Booking data missing",
      "Hide the draft. Ask the coach to verify the next session before contacting anyone.",
    ],
    [
      "Automation opportunities",
      "On a proposal or pilot change",
      "Subtract review time and upkeep from weekly effort. Rank the ideas and show payback in weeks.",
      [3],
      "No net savings",
      "Keep the idea visible and block the pilot. Recheck the estimates with the owner.",
    ],
    [
      "Executive overview",
      "On load and after changes",
      "Combine the sales pipeline, unresolved accounts, potential savings and revenue for the VP.",
      [0, 1, 2, 3, 4, 5],
      "Sample database offline",
      "Use the labeled local sample. Check the data source before sharing a summary.",
    ],
  ];
  xs.forEach((x, j) => {
    const target = 4;
    line(x, 407, x, 446 + j * 13, "#98ACB6", "none");
    line(x, 446 + j * 13, 70 + j * 42, 446 + j * 13, "#98ACB6", "none");
    line(
      70 + j * 42,
      446 + j * 13,
      70 + j * 42,
      619 + target * 147,
      "#98ACB6",
      "none",
    );
    box(
      x - 84,
      332,
      169,
      75,
      [
        "Google Calendar",
        "CRM + email",
        "Coaching records",
        "Time estimates",
        "Revenue history",
        "Local reviews",
      ][j],
      j === 0 ? mint : gray,
      j === 0 ? teal : navy,
      17,
      1,
      "align=center;",
    );
  });
  box(
    32,
    202,
    1136,
    103,
    "Calendar timing is live. The business records and estimates are fictional. Reviews and pilot selections stay in this browser. The coaching queue uses sample bookings, separate from the discovery calendar.",
    gray,
    navy,
    20,
    0,
    "spacingLeft=12;",
  );
  box(
    320,
    530,
    495,
    44,
    "WHEN IT RUNS   /   WHAT CHANGES",
    "none",
    teal,
    17,
    1,
  );
  box(843, 530, 326, 44, "IF SOMETHING GOES WRONG", "none", red, 17, 1);
  rows.forEach(([title, trigger, body, links, issue, fix], j) => {
    let y = 578 + j * 147;
    line(70 + links[0] * 42, y + 41, 320, y + 41, teal);
    links.forEach((k) =>
      box(
        63 + k * 42,
        y + 34,
        14,
        14,
        "",
        teal,
        teal,
        1,
        0,
        "ellipse;spacing=0;",
      ),
    );
    box(320, y, 495, 136, "", j === 4 ? mint : gray);
    box(323, y, 485, 39, title, "none", navy, 21, 1);
    box(323, y + 32, 484, 36, trigger, "none", teal, 16, 1);
    box(323, y + 62, 484, 72, body, "none", navy, 17);
    line(815, y + 41, 844, y + 41, red);
    box(844, y, 324, 136, "", "#FFF0EA");
    box(847, y, 318, 44, issue, "none", red, 17, 1);
    box(847, y + 39, 317, 92, fix, "none", navy, 17);
    if (j === 0) line(562, y + 136, 562, y + 147, teal);
  });
  box(
    32,
    1327,
    1136,
    52,
    "HANDOFFS    /    The VP sees the rollup. Each team keeps its own next action.",
    navy,
    "#ffffff",
    19,
    1,
  );
  [
    "Sales   →   Call brief",
    "Coach   →   Draft or flag",
    "Ops   →   Pilot shortlist",
    "VP   →   Weekly CSV",
  ].forEach((t, j) =>
    box(32 + 286 * j, 1392, 278, 62, t, mint, teal, 17, 1, "align=center;"),
  );
  return xml + "</root></mxGraphModel></diagram>";
}
