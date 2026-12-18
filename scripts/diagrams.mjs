import { overview } from "./overview.mjs";
import { guides, titles } from "../app/guides.mjs";
import { writeFileSync } from "node:fs";
const esc = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const navy = "#12293E",
  green = "#00796B",
  ink = "#243E52",
  light = "#EDF5F7";
let out = '<mxfile host="app.diagrams.net">';
out += overview(esc);
guides.forEach(([q, owner, a, b, c, d, f, g, h, t], i) => {
  out +=
    '<diagram name="' +
    titles[i] +
    '" id="relay' +
    i +
    '"><mxGraphModel page="1" pageWidth="1200" pageHeight="800" grid="0" background="#ffffff"><root><mxCell id="0"/><mxCell id="1" parent="0"/>';
  let index = 2;
  function box(
    x,
    y,
    w,
    height,
    text,
    bg = "none",
    fg = ink,
    size = 18,
    bold = 0,
    style = "",
  ) {
    const id = index++;
    out +=
      '<mxCell id="' +
      id +
      '" value="' +
      esc(text) +
      '" style="rounded=1;arcSize=7;whiteSpace=wrap;html=0;strokeColor=none;fillColor=' +
      bg +
      ";fontColor=" +
      fg +
      ";fontSize=" +
      size +
      ";fontStyle=" +
      bold +
      ";align=left;spacing=12;" +
      style +
      '" vertex="1" parent="1"><mxGeometry x="' +
      x +
      '" y="' +
      y +
      '" width="' +
      w +
      '" height="' +
      height +
      '" as="geometry"/></mxCell>';
    return id;
  }
  box(
    32,
    26,
    1136,
    70,
    "  RELAY     /     OPERATIONS HANDBOOK                                             0" +
      (i + 1) +
      "   OF   04",
    navy,
    "#FFFFFF",
    21,
    1,
  );
  box(36, 110, 840, 59, titles[i], "none", navy, 34, 1);
  box(36, 167, 830, 48, q, "none", ink, 21);
  box(874, 126, 294, 62, "Owner  ·  " + owner, "#DAF5EC", green, 17, 1);
  let last;
  [a, b, c, d].forEach((s, k) => {
    let x = 32 + 294 * k,
      id = box(
        x,
        242,
        254,
        210,
        s,
        light,
        ink,
        18,
        0,
        "spacingTop=44;verticalAlign=middle;",
      );
    box(
      x,
      242,
      254,
      49,
      "0" +
        (k + 1) +
        "   " +
        ["INPUTS", "WHEN IT RUNS", "CHECKS", "RESULTS"][k],
      green,
      "#ffffff",
      16,
      1,
    );
    if (last)
      out +=
        '<mxCell id="' +
        index++ +
        '" edge="1" parent="1" source="' +
        last +
        '" target="' +
        id +
        '" style="endArrow=block;strokeColor=' +
        green +
        ';strokeWidth=3;exitX=1;exitY=0.5;entryX=0;entryY=0.5;"><mxGeometry relative="1" as="geometry"/></mxCell>';
    last = id;
  });
  [f, g, h].forEach((s, k) => {
    let x = [32, 322, 750][k],
      w = [270, 408, 418][k];
    box(x, 495, w, 147, s, "#FFF2E5", ink, 17, 0, "spacingTop=32;");
    box(
      x,
      495,
      w,
      46,
      ["FAILURE SIGNAL", "SAFE RESPONSE", "RECOVERY"][k],
      "none",
      "#9F4B1C",
      16,
      1,
    );
  });
  box(32, 670, 1136, 62, "Try it   /   " + t, "#DAF5EC", green, 18, 1);
  box(
    35,
    740,
    1100,
    45,
    "Synthetic portfolio demo    •    Review decisions stay in the browser    •    No outbound messages",
    "none",
    "#516673",
    15,
  );
  out += "</root></mxGraphModel></diagram>";
});
writeFileSync("docs/Documentation of Relay.drawio", out + "</mxfile>");
