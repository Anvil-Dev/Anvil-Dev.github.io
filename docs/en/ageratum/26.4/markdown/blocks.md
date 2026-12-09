# Organizing Body Text and Tables

Guides are laid out in blocks. Start with a level-1 heading naming the current task, then split independently completable steps into level-2 headings. Leave a blank line between paragraphs. List items should be indented by nesting level; task list checkbox states are written in the resource file.

```markdown
# Iron Smelting

1. Put coal into the fuel slot.
2. Put raw iron into the input slot.
3. Wait for iron ingots to appear in the output slot.

| Slot | Item |
| :--- | ---: |
| Input | Raw Iron |
| Output | Iron Ingot |

> When fuel runs out, items in the input slot are preserved.
```

The separator row in a table controls column alignment. Images occupy their own line, with resource IDs starting from the namespace; for example, `![Furnace](field_guide:textures/guide/furnace.png)` resolves to `assets/field_guide/textures/guide/furnace.png`. Textures used in articles should be distributed with the resource pack.

Place `<directory />` on its own line (`<directory>`, `<directory/>`, and `<ageratum:directory />` also work) to insert a level-two heading labeled 目录 and a list of links to all headings in the page body; repeated or punctuation-only headings still resolve to their exact positions.

[Block parse order](https://github.com/Anvil-Dev/Ageratum/blob/9f4da0d3eff75ff4d6704f1861af6c9b5baea1d9/src/main/java/dev/anvilcraft/resource/ageratum/client/feat/markdown/MarkdownParser.java) · [Directory component](https://github.com/Anvil-Dev/Ageratum/blob/9f4da0d3eff75ff4d6704f1861af6c9b5baea1d9/src/main/java/dev/anvilcraft/resource/ageratum/client/feat/markdown/component/extend/MDDirectoryComponent.java) · [Table implementation](https://github.com/Anvil-Dev/Ageratum/blob/9f4da0d3eff75ff4d6704f1861af6c9b5baea1d9/src/main/java/dev/anvilcraft/resource/ageratum/client/feat/markdown/component/MDTableComponent.java)
