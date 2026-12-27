import { Fragment } from "react";

// แบ่งข้อความเป็นวลีตามช่องว่าง (ยกเว้นหน้า ๆ) ตอนขึ้นบรรทัดใหม่จึงไม่ตัดกลางวลี
function Phrases({ text }) {
  return text.split(/ (?!ๆ)/).map((phrase, index) => (
    <Fragment key={index}>
      <span className="inline-block">{phrase}</span>{" "}
    </Fragment>
  ));
}

export default Phrases;
