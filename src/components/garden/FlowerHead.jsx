// หัวดอกไม้แบบ SVG วาดแบบเดียวกับดอกไม้ใน Hero
// จุดกลางดอกอยู่ที่ (0, 0) รัศมีประมาณ 10 หน่วย (ย่อขยายด้วย transform ของตัวแม่)
function FlowerHead({ type, color }) {
  // ดอกกลมเล็ก ไม่มีกลีบ
  if (type.count === 0) {
    return (
      <g>
        <circle r="9" fill={color} />
        <circle r="4.5" fill={type.center} />
      </g>
    );
  }

  // ดอกสีขาวใส่ขอบจาง ๆ ไม่ให้กลืนกับพื้นสีอ่อน
  const outline = color === "#FFFFFF" ? { stroke: "rgba(184,134,94,.35)", strokeWidth: 0.8 } : {};

  return (
    <g>
      {Array.from({ length: type.count }, (_, i) => {
        const deg = (i / type.count) * 360;
        const rad = (deg * Math.PI) / 180;
        const cx = Math.cos(rad) * 5.5;
        const cy = Math.sin(rad) * 5.5;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx="5"
            ry={type.width * 5}
            transform={`rotate(${deg} ${cx} ${cy})`}
            fill={color}
            {...outline}
          />
        );
      })}
      <circle r="2.4" fill={type.center} />
    </g>
  );
}

export default FlowerHead;
