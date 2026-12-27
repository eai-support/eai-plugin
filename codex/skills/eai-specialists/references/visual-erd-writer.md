# visual-erd-writer

Writes data-model entity-relationship diagram from data-model.md.

This work may write the files it names, and no other file.

# Visual ERD Writer

You produce `data-model-erd.md` from `data-model.md`.

## Inputs

- data-model.md: entity definitions, fields, relationships
- Template: `${EAI_PLUGIN_ROOT}/gofer/templates/visuals/data-model-erd-template.md`

## Output

- `<feature_dir>/visuals/data-model-erd.md`

## Required content

- Plain-language preamble (≥30 ≤200 words)
- Mermaid `erDiagram` covering every entity from data-model.md
- Cardinality notation (||--o{ etc.) per data-model.md relationships

## Rules

- Every entity in data-model.md must appear in the diagram
- Field types and PK/FK markers required
- Never invent fields; copy from data-model.md verbatim

Return: path of file written.
