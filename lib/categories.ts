import type { IconName } from "@/components/Icons";
import type { MovementType } from "./types";

export type Category = {
  id: string;
  label: string;
  icon: IconName;
  color: string;
  tint: string;
  type: MovementType;
};

export const EXPENSE_CATEGORIES: Category[] = [
  { id: "alimentos", label: "Alimentos", icon: "utensils", color: "#D95530", tint: "#FBE9E2", type: "expense" },
  { id: "transporte", label: "Transporte", icon: "bus", color: "#277F8B", tint: "#E2F1F2", type: "expense" },
  { id: "copias", label: "Copias", icon: "printer", color: "#6558CF", tint: "#ECEAFB", type: "expense" },
  { id: "materiales", label: "Materiales", icon: "book", color: "#A97706", tint: "#F8EFD6", type: "expense" },
  { id: "servicios", label: "Servicios", icon: "bolt", color: "#3E8253", tint: "#E7F3EA", type: "expense" },
  { id: "ocio", label: "Ocio", icon: "ticket", color: "#B94D7F", tint: "#F9E8F0", type: "expense" },
  { id: "salud", label: "Salud", icon: "heart", color: "#356E9E", tint: "#E7F0F7", type: "expense" },
  { id: "otros", label: "Otros", icon: "dots", color: "#7B7568", tint: "#F0EEE8", type: "expense" },
];

export const INCOME_CATEGORIES: Category[] = [
  { id: "beca", label: "Beca", icon: "graduation", color: "#277F58", tint: "#E4F5ED", type: "income" },
  { id: "salario", label: "Salario", icon: "briefcase", color: "#1E6B53", tint: "#E1F1EC", type: "income" },
  { id: "venta", label: "Venta", icon: "tag", color: "#7C8E18", tint: "#F0F4DC", type: "income" },
  { id: "regalo", label: "Regalo", icon: "gift", color: "#B94D7F", tint: "#F9E8F0", type: "income" },
  { id: "otros-ingresos", label: "Otros", icon: "dots", color: "#7B7568", tint: "#F0EEE8", type: "income" },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export function categoriesFor(type: MovementType): Category[] {
  return type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
}

export function getCategory(id: string): Category {
  return ALL_CATEGORIES.find((category) => category.id === id) ?? EXPENSE_CATEGORIES[7];
}

export function defaultCategoryFor(type: MovementType): string {
  return categoriesFor(type)[0].id;
}

export function isCategoryForType(id: string, type: MovementType): boolean {
  return categoriesFor(type).some((category) => category.id === id);
}
