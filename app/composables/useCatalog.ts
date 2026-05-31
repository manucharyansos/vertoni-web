import type { Category, Product } from "~/types";

export type CategoryTreeItem = Category & {
  children: CategoryTreeItem[];
};

export const normalizeList = <T = any>(value: any): T[] => {
  if (!value) return [];
  if (Array.isArray(value)) return value as T[];
  if (Array.isArray(value.data)) return value.data as T[];
  return [];
};

export const buildCategoryTree = (
  categories: Category[],
): CategoryTreeItem[] => {
  if (
    categories.some(
      (item) => Array.isArray(item.children) && item.children.length >= 0,
    )
  ) {
    const normalizeChildren = (items: Category[]): CategoryTreeItem[] =>
      [...items]
        .sort(
          (a, b) =>
            (a.sort_order ?? 0) - (b.sort_order ?? 0) ||
            (a.menu_order ?? 0) - (b.menu_order ?? 0) ||
            a.name.localeCompare(b.name),
        )
        .map((item) => ({
          ...item,
          children: normalizeChildren(item.children || []),
        }));
    return normalizeChildren(categories);
  }

  const map = new Map<number, CategoryTreeItem>();
  categories.forEach((category) =>
    map.set(category.id, { ...category, children: [] }),
  );
  const roots: CategoryTreeItem[] = [];
  map.forEach((category) => {
    if (category.parent_id && map.has(category.parent_id))
      map.get(category.parent_id)!.children.push(category);
    else roots.push(category);
  });
  const sortItems = (items: CategoryTreeItem[]) => {
    items.sort(
      (a, b) =>
        (a.sort_order ?? 0) - (b.sort_order ?? 0) ||
        (a.menu_order ?? 0) - (b.menu_order ?? 0) ||
        a.name.localeCompare(b.name),
    );
    items.forEach((item) => sortItems(item.children));
    return items;
  };
  return sortItems(roots);
};

export const flattenCategoryTree = (items: Category[]): Category[] => {
  const flattened: Category[] = [];
  const walk = (nodes: Category[]) => {
    nodes.forEach((node) => {
      flattened.push({ ...node, children: node.children || [] });
      if (node.children?.length) walk(node.children);
    });
  };
  walk(items);
  return flattened;
};

export const findCategoryBySlug = (
  categories: Category[],
  slug?: string | string[] | null,
) => {
  if (!slug) return null;
  const safeSlug = Array.isArray(slug) ? slug[0] : slug;
  return categories.find((item) => item.slug === safeSlug) || null;
};

export const getCategoryDescendantIds = (
  categories: Category[],
  categoryId: number,
) => {
  const map = new Map<number, Category[]>();
  categories.forEach((category) => {
    const parentId = category.parent_id ?? 0;
    if (!map.has(parentId)) map.set(parentId, []);
    map.get(parentId)!.push(category);
  });
  const ids = new Set<number>([categoryId]);
  const stack = [categoryId];
  while (stack.length) {
    const current = stack.pop()!;
    const children = map.get(current) || [];
    children.forEach((child) => {
      if (!ids.has(child.id)) {
        ids.add(child.id);
        stack.push(child.id);
      }
    });
  }
  return Array.from(ids);
};

export const filterProductsByCategoryTree = (
  products: Product[],
  categories: Category[],
  categoryId: number | null,
) => {
  if (!categoryId) return products;
  const ids = new Set(getCategoryDescendantIds(categories, categoryId));
  return products.filter((product) => ids.has(product.category_id));
};

export const categoryFallbackImage = (slug?: string | null) => {
  const key = String(slug || "").toLowerCase();
  if (key.includes("shoe") || key.includes("boot"))
    return "/images/home/cat-belts.jpg";
  if (key.includes("bag")) return "/images/home/cat-bags.jpg";
  if (key.includes("wallet")) return "/images/home/cat-wallets.jpg";
  if (key.includes("jacket") || key.includes("outerwear"))
    return "/images/home/hero-side.jpg";
  return "/images/home/hero-side.jpg";
};
