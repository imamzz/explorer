import { t } from "elysia";

import { __transformDate__ } from "./__transformDate__";

import { __nullable__ } from "./__nullable__";

export const FolderClosurePlain = t.Object(
  { ancestorId: t.Integer(), descendantId: t.Integer(), depth: t.Integer() },
  { additionalProperties: false },
);

export const FolderClosureRelations = t.Object(
  {},
  { additionalProperties: false },
);

export const FolderClosurePlainInputCreate = t.Object(
  { depth: t.Integer() },
  { additionalProperties: false },
);

export const FolderClosurePlainInputUpdate = t.Object(
  { depth: t.Optional(t.Integer()) },
  { additionalProperties: false },
);

export const FolderClosureRelationsInputCreate = t.Object(
  {},
  { additionalProperties: false },
);

export const FolderClosureRelationsInputUpdate = t.Partial(
  t.Object({}, { additionalProperties: false }),
);

export const FolderClosureWhere = t.Partial(
  t.Recursive(
    (Self) =>
      t.Object(
        {
          AND: t.Union([Self, t.Array(Self, { additionalProperties: false })]),
          NOT: t.Union([Self, t.Array(Self, { additionalProperties: false })]),
          OR: t.Array(Self, { additionalProperties: false }),
          ancestorId: t.Integer(),
          descendantId: t.Integer(),
          depth: t.Integer(),
        },
        { additionalProperties: false },
      ),
    { $id: "FolderClosure" },
  ),
);

export const FolderClosureWhereUnique = t.Recursive(
  (Self) =>
    t.Intersect(
      [
        t.Partial(t.Object({}, { additionalProperties: false }), {
          additionalProperties: false,
        }),
        t.Union([], { additionalProperties: false }),
        t.Partial(
          t.Object({
            AND: t.Union([
              Self,
              t.Array(Self, { additionalProperties: false }),
            ]),
            NOT: t.Union([
              Self,
              t.Array(Self, { additionalProperties: false }),
            ]),
            OR: t.Array(Self, { additionalProperties: false }),
          }),
          { additionalProperties: false },
        ),
        t.Partial(
          t.Object(
            {
              ancestorId: t.Integer(),
              descendantId: t.Integer(),
              depth: t.Integer(),
            },
            { additionalProperties: false },
          ),
        ),
      ],
      { additionalProperties: false },
    ),
  { $id: "FolderClosure" },
);

export const FolderClosureSelect = t.Partial(
  t.Object(
    {
      ancestorId: t.Boolean(),
      descendantId: t.Boolean(),
      depth: t.Boolean(),
      _count: t.Boolean(),
    },
    { additionalProperties: false },
  ),
);

export const FolderClosureInclude = t.Partial(
  t.Object({ _count: t.Boolean() }, { additionalProperties: false }),
);

export const FolderClosureOrderBy = t.Partial(
  t.Object(
    {
      ancestorId: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      descendantId: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      depth: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
    },
    { additionalProperties: false },
  ),
);

export const FolderClosure = t.Composite(
  [FolderClosurePlain, FolderClosureRelations],
  { additionalProperties: false },
);

export const FolderClosureInputCreate = t.Composite(
  [FolderClosurePlainInputCreate, FolderClosureRelationsInputCreate],
  { additionalProperties: false },
);

export const FolderClosureInputUpdate = t.Composite(
  [FolderClosurePlainInputUpdate, FolderClosureRelationsInputUpdate],
  { additionalProperties: false },
);
