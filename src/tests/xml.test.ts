import { describe, expect, it } from "vitest";
import { XmlParseError } from "@/classes/XmlParseError";
import {
  asRecords,
  attribute,
  attributes,
  child,
  children,
  decodeString,
  firstChild,
  parseBoolean,
  parseXml,
  text
} from "@/services/xml";

describe("shared XML utilities", () => {
  it("decodes decimal and hexadecimal numeric character references", () => {
    expect(decodeString("o&#39;Leary &#x1F600;")).toBe("o'Leary 😀");
  });

  it("reads objects, repeated children, attributes and text consistently", () => {
    const document = parseXml(`
      <?xml version="1.0"?>
      <root enabled="true" empty="" apostrophe="o&#39;Leary">
        <entry id="first"> First &#x76;alue </entry>
        <entry id="second"><![CDATA[Second value]]></entry>
      </root>
    `);
    const root = child(document, "root");
    const entries = asRecords(children(root, "entry"));

    expect(entries).toHaveLength(2);
    expect(attribute(root, "enabled")).toBe("true");
    expect(attribute(root, "empty")).toBe("");
    expect(attribute(root, "apostrophe")).toBe("o'Leary");
    expect(attributes(root)).toEqual({ enabled: "true", empty: "", apostrophe: "o'Leary" });
    expect(attribute(entries[0], "id")).toBe("first");
    expect(text(entries[0])).toBe(" First value ");
    expect(attribute(entries[1], "id")).toBe("second");
    expect(text(entries[1])).toBe("Second value");
    expect(text(root, "entry")).toBe(" First value ");
    expect(firstChild(root)).toBe(entries[0]);
  });

  it("parses boolean attributes without treating unknown values as false", () => {
    expect(parseBoolean("true")).toBe(true);
    expect(parseBoolean("0")).toBe(false);
    expect(parseBoolean("unexpected")).toBeUndefined();
    expect(parseBoolean(null)).toBeUndefined();
  });

  it("throws a source-aware error when XMLValidator reports malformed XML", () => {
    expect(() => parseXml("<root><entry></root>", "invalid-fixture.xml"))
      .toThrow(/invalid-fixture\.xml/);
    expect(() => parseXml("<root><entry></root>", "invalid-fixture.xml"))
      .toThrow(XmlParseError);
  });

  it("repairs the malformed XML declaration used by game localization files", () => {
    const document = parseXml('?xml version="1.0" encoding="utf-8"?>\n<root><entry>value</entry></root>');
    expect(text(child(document, "root"), "entry")).toBe("value");
  });

  it("rejects documents with multiple roots", () => {
    expect(() => parseXml("<root/><anotherRoot/>", "multiple-roots.xml")).toThrow(XmlParseError);
  });
});
