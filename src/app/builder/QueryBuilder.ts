export type QueryParams = Record<string, unknown>;

export interface BuiltQuery {
  where: Record<string, any>; // unknown এর জায়গায় any দিন
  orderBy: Record<string, "asc" | "desc">;
  skip: number;
  take: number;
  page: number;
  limit: number;
}

export class QueryBuilder {
  private query: QueryParams;
  private where: Record<string, unknown> = {};

  constructor(query: QueryParams = {}) {
    this.query = query;
  }

  search(fields: string[]) {
    const term =
      typeof this.query.searchTerm === "string"
        ? this.query.searchTerm.trim()
        : "";
    if (term && fields.length) {
      this.where.OR = fields.map((f) => ({
        [f]: { contains: term, mode: "insensitive" },
      }));
    }
    return this;
  }

  filter(allowed: string[]) {
    for (const key of allowed) {
      const value = this.query[key];
      if (
        (typeof value === "string" ||
          typeof value === "number" ||
          typeof value === "boolean") &&
        value !== ""
      ) {
        this.where[key] = value;
      }
    }
    return this;
  }

  scope(extra: Record<string, unknown>) {
    Object.assign(this.where, extra);
    return this;
  }

  build(
    defaultSort = "createdAt",
    allowedSortFields?: readonly string[],
  ): BuiltQuery {
    const page = this.toPositiveInteger(this.query.page, 1);
    const limit = Math.min(100, this.toPositiveInteger(this.query.limit, 10));
    const requestedSortBy =
      typeof this.query.sortBy === "string" ? this.query.sortBy : defaultSort;
    const sortBy =
      !allowedSortFields || allowedSortFields.includes(requestedSortBy)
        ? requestedSortBy
        : defaultSort;
    const sortOrder =
      (this.query.sortOrder as "asc" | "desc") === "asc" ? "asc" : "desc";

    return {
      where: this.where,
      orderBy: { [sortBy]: sortOrder },
      skip: (page - 1) * limit,
      take: limit,
      page,
      limit,
    };
  }

  private toPositiveInteger(value: unknown, fallback: number): number {
    const parsed = typeof value === "string" ? Number(value) : Number(value);
    return Number.isFinite(parsed) && parsed > 0
      ? Math.floor(parsed)
      : fallback;
  }
}

export const meta = (total: number, q: BuiltQuery) => ({
  page: q.page || 1,
  limit: q.limit || 10,
  total,
  totalPage: Math.ceil(total / q.limit),
});
