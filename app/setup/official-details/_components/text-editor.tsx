import { type ReactNode, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Icon } from "@/components/ui/icon";
import { cleanHtml, isSafeLink } from "./clean-html";

/** How policy text looks, in the editor and in its preview. */
export const policyText =
  "space-y-4 wrap-anywhere [&_a]:text-brand [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6";

const tools: { command: string; label: string; face: ReactNode }[][] = [
  [
    { command: "bold", label: "Bold", face: <b>B</b> },
    { command: "italic", label: "Italic", face: <i>I</i> },
    { command: "underline", label: "Underline", face: <u>U</u> },
    { command: "strikeThrough", label: "Strikethrough", face: <s>S</s> },
    { command: "subscript", label: "Subscript", face: <span>x<sub>2</sub></span> },
    { command: "superscript", label: "Superscript", face: <span>x<sup>2</sup></span> },
  ],
  [
    { command: "insertUnorderedList", label: "Bulleted list", face: <Icon name="list-bullet" width={18} height={18} /> },
    { command: "insertOrderedList", label: "Numbered list", face: <Icon name="list-number" width={18} height={18} /> },
  ],
];
const commands = tools.flat().map((tool) => tool.command);

const groupStyles = "flex divide-x divide-neutral-300 overflow-hidden rounded-sm border border-neutral-300 bg-white";
const toolStyles =
  "grid h-8 w-8 place-items-center font-serif text-sm -outline-offset-4 hover:bg-sand disabled:opacity-40 aria-pressed:bg-brand-soft sm:w-[34px]";

/**
 * A small formatted text editor. `initial` is read once: give it a new key to load other text.
 * ponytail: document.execCommand is deprecated but works in every browser; move to an editor library if it needs more.
 */
export function TextEditor({
  label,
  initial,
  onChange,
  error,
}: {
  label: string;
  initial: string;
  onChange: (html: string) => void;
  error: string;
}) {
  const [html] = useState({ __html: initial });
  const editor = useRef<HTMLDivElement>(null);
  const range = useRef<Range>(null);
  const [active, setActive] = useState<string[]>([]);
  const [selected, setSelected] = useState({ text: false, link: false });
  const [link, setLink] = useState<string>();
  const [linkError, setLinkError] = useState("");

  useEffect(() => {
    function update() {
      const selection = getSelection();
      const box = editor.current;
      if (!box || !selection?.rangeCount || !box.contains(selection.anchorNode) || !box.contains(selection.focusNode)) return;
      range.current = selection.getRangeAt(0).cloneRange();
      setActive(commands.filter((command) => document.queryCommandState(command)));
      setSelected({ text: !selection.isCollapsed, link: !!selection.anchorNode?.parentElement?.closest("a") });
    }
    document.addEventListener("selectionchange", update);
    return () => document.removeEventListener("selectionchange", update);
  }, []);

  function run(command: string, value?: string) {
    editor.current?.focus();
    if (range.current) {
      getSelection()?.removeAllRanges();
      getSelection()?.addRange(range.current);
    }
    document.execCommand(command, false, value);
    setActive(commands.filter((name) => document.queryCommandState(name)));
  }

  function addLink() {
    const typed = (link ?? "").trim();
    const href = /^[a-z]+:/i.test(typed) ? typed : `https://${typed}`;
    if (!typed || !isSafeLink(href)) {
      setLinkError("Enter a web address, such as https://example.com.");
      return;
    }
    run("createLink", href);
    setLink(undefined);
  }

  return (
    <div>
      <div className="rounded-sm border border-neutral-300">
        <div role="group" aria-label="Formatting" className="flex flex-wrap gap-2 rounded-t-sm border-b border-neutral-300 bg-neutral-100 p-2">
          {tools.map((group) => (
            <div key={group[0].command} className={groupStyles}>
              {group.map(({ command, label: name, face }) => (
                <button
                  key={command}
                  type="button"
                  aria-label={name}
                  title={name}
                  aria-pressed={active.includes(command)}
                  // Keeps the text selected while the button is pressed.
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => run(command)}
                  className={toolStyles}
                >
                  {face}
                </button>
              ))}
            </div>
          ))}
          <div className={groupStyles}>
            <button
              type="button"
              aria-label="Add link"
              title="Add link (select some text first)"
              disabled={!selected.text}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                setLinkError("");
                setLink("");
              }}
              className={toolStyles}
            >
              <Icon name="link" width={18} height={18} tint />
            </button>
            <button
              type="button"
              aria-label="Remove link"
              title="Remove link"
              disabled={!selected.link}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => run("unlink")}
              className={toolStyles}
            >
              <Icon name="unlink" width={18} height={18} />
            </button>
          </div>
          {link !== undefined && (
            <div className="w-full">
              <div className="flex flex-wrap gap-2">
                <input
                  autoFocus
                  aria-label="Link address"
                  aria-describedby="link-error"
                  placeholder="https://example.com"
                  value={link}
                  onChange={(event) => {
                    setLink(event.target.value);
                    setLinkError("");
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setLink(undefined);
                    if (event.key !== "Enter") return;
                    // Enter would submit the whole page.
                    event.preventDefault();
                    addLink();
                  }}
                  className="h-9 min-w-0 flex-[1_1_10rem] rounded-sm border border-neutral-300 bg-white px-3 text-sm"
                />
                <Button className="px-4! py-2!" onClick={addLink}>
                  Add
                </Button>
                <Button variant="ghost" onClick={() => setLink(undefined)}>
                  Cancel
                </Button>
              </div>
              <FieldError id="link-error" className="text-xs/4 font-medium not-empty:mt-1.5">
                {linkError}
              </FieldError>
            </div>
          )}
        </div>
        <div
          ref={editor}
          role="textbox"
          aria-multiline
          aria-label={label}
          aria-invalid={error ? true : undefined}
          aria-describedby="editor-error"
          contentEditable
          suppressContentEditableWarning
          dangerouslySetInnerHTML={html}
          onInput={(event) => onChange(event.currentTarget.innerHTML)}
          onPaste={(event) => {
            const pasted = event.clipboardData.getData("text/html");
            if (!pasted) return;
            event.preventDefault();
            document.execCommand("insertHTML", false, cleanHtml(pasted));
          }}
          className={`h-[400px] overflow-y-auto rounded-b-sm bg-white p-4 text-neutral-700 ${policyText}`}
        />
      </div>
      <FieldError id="editor-error" className="text-sm/5 not-empty:mt-1.5">
        {error}
      </FieldError>
    </div>
  );
}
